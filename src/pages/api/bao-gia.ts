import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { tachCauLenh } from '../../lib/khoi-tao';
import bangYeuCauSql from '../../../migrations/0002_yeu_cau_bao_gia.sql?raw';

// Route chạy phía server trên Cloudflare Workers (không prerender).
export const prerender = false;

/**
 * Nhận yêu cầu báo giá: lưu vào D1, gửi email, rồi chuyển tiếp tới các kênh tùy chọn.
 *
 * 1. D1 (binding DB, bảng yeu_cau_bao_gia — migrations/0002_yeu_cau_bao_gia.sql): luôn lưu, tự tạo bảng.
 * 2. Email (binding SEND_EMAIL trong wrangler.jsonc): gửi tới QUOTE_EMAIL_TO
 *    (mặc định baogia@daucongnghiephp.com.vn), người gửi QUOTE_EMAIL_FROM (mặc định web@daucongnghiephp.com.vn).
 * 3. Tùy chọn: QUOTE_TELEGRAM_BOT_TOKEN + QUOTE_TELEGRAM_CHAT_ID (Telegram), QUOTE_WEBHOOK_URL (POST JSON { text, lead }).
 * Khách nhận "thành công" khi ít nhất một kênh (D1, email, Telegram, webhook) nhận được.
 * File này chỉ là API phía server: không đổi HTML của trang nào.
 */

interface QuoteItem {
  product: string;
  packaging?: string;
  quantity?: string;
}

interface Lead {
  name: string;
  phone: string;
  company: string;
  taxId?: string;
  location?: string;
  deadline?: string;
  note?: string;
  items: QuoteItem[];
  page?: string;
  submittedAt: string;
}

interface SendEmailBinding {
  send(message: { to: string; from: string | { email: string; name: string }; subject: string; text: string }): Promise<unknown>;
}

type Env = {
  DB?: D1Database;
  SEND_EMAIL?: SendEmailBinding;
  QUOTE_EMAIL_TO?: string;
  QUOTE_EMAIL_FROM?: string;
  QUOTE_TELEGRAM_BOT_TOKEN?: string;
  QUOTE_TELEGRAM_CHAT_ID?: string;
  QUOTE_WEBHOOK_URL?: string;
};

const clip = (v: unknown, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const PHONE_RE = /^(\+?84|0)\d{8,10}$/;

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get('content-type') ?? '';
  if (type.includes('application/json')) return (await request.json()) as Record<string, unknown>;
  const form = await request.formData();
  const products = form.getAll('product').map(String);
  const packagings = form.getAll('packaging').map(String);
  const quantities = form.getAll('quantity').map(String);
  return {
    ...Object.fromEntries([...form.entries()].filter(([k]) => !['product', 'packaging', 'quantity'].includes(k))),
    items: products.map((product, i) => ({ product, packaging: packagings[i], quantity: quantities[i] })),
  };
}

function validate(raw: Record<string, unknown>): { lead?: Lead; error?: string } {
  const items = (Array.isArray(raw.items) ? raw.items : [])
    .map((it: any) => ({ product: clip(it?.product, 200), packaging: clip(it?.packaging, 60), quantity: clip(it?.quantity, 60) }))
    .filter((it) => it.product)
    .slice(0, 30);
  const lead: Lead = {
    name: clip(raw.name, 120),
    phone: clip(raw.phone, 20).replace(/[\s.-]/g, ''),
    company: clip(raw.company, 200),
    taxId: clip(raw.taxId, 20),
    location: clip(raw.location, 200),
    deadline: clip(raw.deadline, 60),
    note: clip(raw.note, 1500),
    items,
    page: clip(raw.page, 300),
    submittedAt: new Date().toISOString(),
  };
  if (!lead.name) return { error: 'Vui lòng nhập họ tên.' };
  if (!PHONE_RE.test(lead.phone)) return { error: 'Số điện thoại chưa đúng định dạng.' };
  if (!lead.company) return { error: 'Vui lòng nhập tên công ty.' };
  if (!items.length) return { error: 'Vui lòng nhập ít nhất một sản phẩm.' };
  return { lead };
}

function toText(lead: Lead): string {
  const lines = [
    'YÊU CẦU BÁO GIÁ MỚI',
    `Họ tên: ${lead.name}`,
    `SĐT/Zalo: ${lead.phone}`,
    `Công ty: ${lead.company}`,
    lead.taxId && `MST: ${lead.taxId}`,
    lead.location && `Giao tại: ${lead.location}`,
    lead.deadline && `Cần hàng: ${lead.deadline}`,
    'Sản phẩm:',
    ...lead.items.map((it, i) => `  ${i + 1}. ${it.product}${it.packaging ? ` · ${it.packaging}` : ''}${it.quantity ? ` · SL: ${it.quantity}` : ''}`),
    lead.note && `Ghi chú: ${lead.note}`,
    lead.page && `Trang gửi: ${lead.page}`,
  ];
  return lines.filter(Boolean).join('\n');
}

let daTaoBang = false;

/** Lưu vào D1. Trả về id dòng mới, hoặc null nếu không lưu được. */
async function saveToD1(lead: Lead, db: D1Database | undefined): Promise<number | null> {
  if (!db) return null;
  try {
    if (!daTaoBang) {
      await db.batch(tachCauLenh(bangYeuCauSql).map((c) => db.prepare(c)));
      daTaoBang = true;
    }
    const r = await db
      .prepare(
        `INSERT INTO yeu_cau_bao_gia (gui_luc, ho_ten, dien_thoai, cong_ty, mst, giao_tai, can_hang, ghi_chu, san_pham, trang_gui)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        lead.submittedAt, lead.name, lead.phone, lead.company,
        lead.taxId || null, lead.location || null, lead.deadline || null, lead.note || null,
        JSON.stringify(lead.items), lead.page || null,
      )
      .run();
    return Number(r.meta?.last_row_id ?? 0) || 0;
  } catch (e) {
    console.error('bao-gia: lưu D1 lỗi', e);
    return null;
  }
}

async function sendEmail(lead: Lead, text: string, cfg: Env, id: number | null): Promise<boolean> {
  if (!cfg.SEND_EMAIL) return false;
  const gioVN = new Date(lead.submittedAt).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  try {
    await cfg.SEND_EMAIL.send({
      to: cfg.QUOTE_EMAIL_TO || 'baogia@daucongnghiephp.com.vn',
      from: { email: cfg.QUOTE_EMAIL_FROM || 'web@daucongnghiephp.com.vn', name: 'Form báo giá website' },
      subject: `[Báo giá${id ? ` #${id}` : ''}] ${lead.company} – ${lead.name} – ${lead.phone}`,
      text: `${text}\nThời gian: ${gioVN}${id ? `\nMã lưu D1: #${id}` : ''}`,
    });
    return true;
  } catch (e: any) {
    console.error('bao-gia: gửi email lỗi', e?.code, e?.message ?? e);
    return false;
  }
}

async function deliver(lead: Lead, cfg: Env): Promise<boolean> {
  const text = toText(lead);
  const id = await saveToD1(lead, cfg.DB);
  const jobs: Promise<boolean>[] = [sendEmail(lead, text, cfg, id)];
  const ok = (p: Promise<Response>) => p.then((r) => r.ok).catch(() => false);
  if (cfg.QUOTE_TELEGRAM_BOT_TOKEN && cfg.QUOTE_TELEGRAM_CHAT_ID) {
    jobs.push(
      ok(fetch(`https://api.telegram.org/bot${cfg.QUOTE_TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id: cfg.QUOTE_TELEGRAM_CHAT_ID, text }),
      })),
    );
  }
  if (cfg.QUOTE_WEBHOOK_URL) {
    jobs.push(
      ok(fetch(cfg.QUOTE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, lead }),
      })),
    );
  }
  const results = await Promise.all(jobs);
  if (id && results[0]) {
    await cfg.DB!.prepare('UPDATE yeu_cau_bao_gia SET email_ok = 1 WHERE id = ?').bind(id).run().catch(() => {});
  }
  // Thành công khi ít nhất một kênh nhận được (kể cả chỉ lưu được D1).
  return id !== null || results.some(Boolean);
}

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) =>
    wantsJson
      ? new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } })
      : redirect(status === 200 ? '/bao-gia-thanh-cong' : `/bao-gia?loi=${encodeURIComponent(String(body.error ?? 'Không gửi được'))}`, 303);

  let raw: Record<string, unknown>;
  try {
    raw = await readBody(request);
  } catch {
    return reply(400, { ok: false, error: 'Dữ liệu gửi lên không hợp lệ.' });
  }

  // Trường bẫy chống spam: người dùng thật không nhìn thấy nên luôn để trống.
  if (clip(raw.website)) return reply(200, { ok: true });

  const { lead, error } = validate(raw);
  if (!lead) return reply(400, { ok: false, error });

  const cfg = env as unknown as Env;
  if (!cfg.DB && !cfg.SEND_EMAIL && !cfg.QUOTE_TELEGRAM_BOT_TOKEN && !cfg.QUOTE_WEBHOOK_URL) {
    return reply(503, { ok: false, error: 'Form chưa được cấu hình kênh nhận. Vui lòng gọi hoặc nhắn Zalo.', reason: 'not_configured' });
  }

  const ok = await deliver(lead, cfg);
  return ok
    ? reply(200, { ok: true })
    : reply(502, { ok: false, error: 'Không gửi được yêu cầu. Vui lòng gọi hoặc nhắn Zalo.' });
};

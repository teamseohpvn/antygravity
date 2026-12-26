// Đăng nhập trang nội bộ: /xem-yeu-cau-bao-gia, /admin, /admin/kho (một phiên dùng chung).
// Mật khẩu: secret XEM_YC_PASSWORD (đặt bằng `npx wrangler secret put XEM_YC_PASSWORD`).
// Chưa đặt secret thì dùng mật khẩu mặc định, chỉ lưu dạng băm PBKDF2 (không có mật khẩu gốc trong code).
// Giới hạn: tối đa 3 lần nhập sai / 1 phút / IP (và 20 lần / 1 phút toàn site), lưu trong D1.
import { env } from 'cloudflare:workers';
import { tachCauLenh } from './khoi-tao';
import bangSql from '../../migrations/0003_xem_yeu_cau.sql?raw';
import bangYeuCauSql from '../../migrations/0002_yeu_cau_bao_gia.sql?raw';

// Tên mới (23/12/2026) vì cookie cũ 'xem_yc' chỉ có hiệu lực ở /xem-yeu-cau-bao-gia, trùng tên sẽ che cookie mới.
export const COOKIE_XEM = 'hp_quan_tri';
export const DUONG_DAN = '/xem-yeu-cau-bao-gia';
export const SO_LAN_TOI_DA = 3;
const SO_LAN_TOAN_SITE = 20;
const CUA_SO_MS = 60_000;
const PHIEN_MS = 8 * 60 * 60 * 1000; // 8 giờ

// PBKDF2-SHA256, 100 000 vòng: muối và giá trị băm của mật khẩu mặc định.
const MUOI_MAC_DINH = 'dhj5-V_GjQHP39YKjALvlQ';
const BAM_MAC_DINH = 'VmSqBlPV0eDFF8fX_Za3iHezYDVrfnJkSUTytJJpAv8';

type XemEnv = { DB?: D1Database; XEM_YC_PASSWORD?: string };
const cfg = () => env as unknown as XemEnv;
export const db = () => cfg().DB;

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const sha256 = async (s: string) => b64url(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function pbkdf2(pw: string, salt: Uint8Array): Promise<string> {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return b64url(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100_000 }, key, 256));
}

function bangNhau(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.min(a.length, b.length); i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Chưa đặt secret XEM_YC_PASSWORD (trang quản trị hiện cảnh báo). */
export const dungMatKhauMacDinh = () => !cfg().XEM_YC_PASSWORD;

async function dungMatKhau(pw: string): Promise<boolean> {
  const secret = cfg().XEM_YC_PASSWORD;
  if (secret) return bangNhau(await sha256('pw:' + pw), await sha256('pw:' + secret));
  return bangNhau(await pbkdf2(pw, fromB64url(MUOI_MAC_DINH)), BAM_MAC_DINH);
}

let daTaoBang = false;
export async function damBaoBang(d: D1Database): Promise<void> {
  if (daTaoBang) return;
  // Chỉ chạy CREATE khi còn thiếu bảng (tránh chạy DDL ở mỗi lần Worker khởi động).
  const { n } =
    (await d
      .prepare("SELECT count(*) AS n FROM sqlite_master WHERE type = 'table' AND name IN ('xem_yc_dang_nhap', 'xem_yc_phien', 'yeu_cau_bao_gia')")
      .first<{ n: number }>()) ?? { n: 0 };
  if (n < 3) await d.batch([...tachCauLenh(bangSql), ...tachCauLenh(bangYeuCauSql)].map((c) => d.prepare(c)));
  daTaoBang = true;
}

export const layIp = (request: Request) =>
  request.headers.get('cf-connecting-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'khong-ro';

/** Còn phải chờ bao nhiêu giây mới được thử lại (0 = được thử). */
export async function thoiGianCho(d: D1Database, ip: string): Promise<number> {
  const tu = Date.now() - CUA_SO_MS;
  const r = await d
    .prepare(
      `SELECT
         (SELECT count(*) FROM xem_yc_dang_nhap WHERE ip = ?1 AND luc > ?2) AS cua_ip,
         (SELECT min(luc) FROM (SELECT luc FROM xem_yc_dang_nhap WHERE ip = ?1 AND luc > ?2 ORDER BY luc DESC LIMIT ?3)) AS cu_nhat_ip,
         (SELECT count(*) FROM xem_yc_dang_nhap WHERE luc > ?2) AS toan_site`,
    )
    .bind(ip, tu, SO_LAN_TOI_DA)
    .first<{ cua_ip: number; cu_nhat_ip: number | null; toan_site: number }>();
  if (!r) return 0;
  if (r.cua_ip >= SO_LAN_TOI_DA && r.cu_nhat_ip) return Math.max(1, Math.ceil((r.cu_nhat_ip + CUA_SO_MS - Date.now()) / 1000));
  if (r.toan_site >= SO_LAN_TOAN_SITE) return 60;
  return 0;
}

export type KetQuaDangNhap = { ok: true; cookie: string } | { ok: false; loi: string; conLai?: number };

export async function dangNhap(d: D1Database, ip: string, pw: string): Promise<KetQuaDangNhap> {
  const cho = await thoiGianCho(d, ip);
  if (cho > 0) return { ok: false, loi: `Đã nhập sai ${SO_LAN_TOI_DA} lần trong 1 phút. Vui lòng thử lại sau ${cho} giây.` };

  if (!(await dungMatKhau(pw))) {
    const now = Date.now();
    await d.batch([
      d.prepare('INSERT INTO xem_yc_dang_nhap (ip, luc) VALUES (?, ?)').bind(ip, now),
      d.prepare('DELETE FROM xem_yc_dang_nhap WHERE luc < ?').bind(now - 24 * 3600 * 1000),
    ]);
    const { n } = (await d.prepare('SELECT count(*) AS n FROM xem_yc_dang_nhap WHERE ip = ? AND luc > ?').bind(ip, now - CUA_SO_MS).first<{ n: number }>()) ?? { n: 0 };
    const conLai = Math.max(0, SO_LAN_TOI_DA - n);
    return { ok: false, conLai, loi: conLai ? `Sai mật khẩu. Còn ${conLai} lần thử trong 1 phút.` : 'Sai mật khẩu. Đã hết lượt, vui lòng thử lại sau 1 phút.' };
  }

  const token = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await d.batch([
    d.prepare('INSERT INTO xem_yc_phien (token_hash, het_han) VALUES (?, ?)').bind(await sha256(token), now + PHIEN_MS),
    d.prepare('DELETE FROM xem_yc_phien WHERE het_han < ?').bind(now),
    d.prepare('DELETE FROM xem_yc_dang_nhap WHERE ip = ?').bind(ip),
  ]);
  return { ok: true, cookie: token };
}

export async function phienHopLe(d: D1Database, token: string | undefined): Promise<boolean> {
  if (!token || token.length > 100) return false;
  const r = await d.prepare('SELECT het_han FROM xem_yc_phien WHERE token_hash = ?').bind(await sha256(token)).first<{ het_han: number }>();
  return Boolean(r && r.het_han > Date.now());
}

export async function dangXuat(d: D1Database, token: string | undefined): Promise<void> {
  if (token) await d.prepare('DELETE FROM xem_yc_phien WHERE token_hash = ?').bind(await sha256(token)).run();
}

export const cookieXem = (secure: boolean) => ({
  httpOnly: true,
  secure,
  sameSite: 'strict' as const,
  path: '/',
  maxAge: PHIEN_MS / 1000,
});

export function cungNguon(request: Request): boolean {
  const origin = request.headers.get('origin');
  return Boolean(origin) && origin === new URL(request.url).origin;
}

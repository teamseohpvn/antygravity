// Cổng vào chung của các trang nội bộ (/admin, /admin/kho, /xem-yeu-cau-bao-gia): chặn bot, đăng nhập, đăng xuất, mã 401.
// Mật khẩu và phiên: src/lib/xem-yeu-cau-auth.ts. Đăng nhập một lần dùng cho cả ba trang.
import type { AstroGlobal } from 'astro';
import { COOKIE_XEM, cookieXem, cungNguon, damBaoBang, dangNhap, dangXuat, db, layIp, phienHopLe, thoiGianCho } from './xem-yeu-cau-auth';

// Trang nội bộ: bot/crawler (Googlebot, Bingbot, bot AI…) nhận 403 ngay, không thấy cả form đăng nhập.
const BOT_UA = /bot|crawl|spider|slurp|mediapartners|adsbot|google-|googleother|facebookexternalhit|bingpreview|headless|python-requests|curl|wget|httpclient|scrapy/i;

export interface Cong { d: D1Database; daDangNhap: boolean; loi: string; cho: number }

export async function moCong(Astro: AstroGlobal, duongDan: string): Promise<Response | Cong> {
  Astro.response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  Astro.response.headers.set('Cache-Control', 'no-store');
  // same-origin (KHÔNG dùng no-referrer: trình duyệt sẽ gửi Origin: null khi submit form → Astro chặn "Cross-site POST").
  Astro.response.headers.set('Referrer-Policy', 'same-origin');
  // Không cho trang khác nhúng trang quản trị vào khung (chống lừa bấm).
  Astro.response.headers.set('X-Frame-Options', 'DENY');

  if (BOT_UA.test(Astro.request.headers.get('user-agent') ?? '')) {
    return new Response('403 Forbidden', {
      status: 403,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex, nofollow, noarchive', 'cache-control': 'no-store' },
    });
  }

  const d = db();
  if (!d) return new Response('Chưa gắn D1 (binding DB).', { status: 503 });
  try {
    await damBaoBang(d);
  } catch {
    // D1 bận tạm thời: thử lại một lần.
    await new Promise((r) => setTimeout(r, 300));
    await damBaoBang(d);
  }

  const ip = layIp(Astro.request);
  const token = Astro.cookies.get(COOKIE_XEM)?.value;
  let loi = '';
  if (Astro.request.method === 'POST') {
    if (!cungNguon(Astro.request)) return new Response('Forbidden', { status: 403 });
    const form = await Astro.request.formData();
    if (form.get('dang_xuat')) {
      await dangXuat(d, token);
      Astro.cookies.delete(COOKIE_XEM, { path: '/' });
      return Astro.redirect(duongDan, 303);
    }
    const kq = await dangNhap(d, ip, String(form.get('mat_khau') ?? '').slice(0, 200));
    if (kq.ok) {
      Astro.cookies.set(COOKIE_XEM, kq.cookie, cookieXem(Astro.url.protocol === 'https:'));
      return Astro.redirect(duongDan, 303);
    }
    loi = kq.loi;
  }

  const daDangNhap = await phienHopLe(d, token);
  const cho = daDangNhap || loi ? 0 : await thoiGianCho(d, ip);
  // Chưa đăng nhập: trả 401 (Google không lập chỉ mục trang 4xx).
  // Dùng scheme "Form" thay vì "Basic" để trình duyệt hiện form đăng nhập của trang, không bật hộp thoại Basic Auth.
  if (!daDangNhap) {
    Astro.response.status = 401;
    Astro.response.headers.set('WWW-Authenticate', 'Form realm="Noi bo HP"');
  }
  return { d, daDangNhap, loi, cho };
}

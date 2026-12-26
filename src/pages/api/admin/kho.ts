// Lưu tồn kho vào D1 rồi đăng lại riêng trang báo giá mỡ. Gọi từ nút "Áp dụng" ở /admin/kho.
import type { APIRoute } from 'astro';
import { COOKIE_XEM, cungNguon, damBaoBang, db, phienHopLe } from '../../../lib/xem-yeu-cau-auth';
import { docThayDoi, khoaTon, luuTonKho } from '../../../lib/ton-kho';
import { dongGiaMo } from '../../../lib/dong-gia-mo';
import { TRANG_KHO, laXemTruoc } from '../../../lib/trang-tinh';
import { xuatBan } from '../../../lib/xuat-ban';

export const prerender = false;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
  });

export const POST: APIRoute = async (ctx) => {
  if (!cungNguon(ctx.request)) return json(403, { ok: false, loi: 'Yêu cầu không hợp lệ.' });
  const d = db();
  if (!d) return json(503, { ok: false, loi: 'Chưa gắn D1 (binding DB).' });
  await damBaoBang(d);
  if (!(await phienHopLe(d, ctx.cookies.get(COOKIE_XEM)?.value))) {
    return json(401, { ok: false, loi: 'Phiên đăng nhập đã hết. Hãy mở trang đăng nhập ở tab khác, đăng nhập rồi bấm lại, số vừa nhập vẫn còn.' });
  }
  let body: any;
  try {
    body = await ctx.request.json();
  } catch {
    return json(400, { ok: false, loi: 'Dữ liệu không hợp lệ.' });
  }

  let daGhi = 0;
  // chiDangLai: thử đăng lại trang khi lần trước lưu được số nhưng dựng trang lỗi.
  if (body?.chiDangLai !== true) {
    const ds = docThayDoi(body?.dong, new Set(dongGiaMo().map((r) => khoaTon(r.ten, r.quy_cach))));
    if (typeof ds === 'string') return json(400, { ok: false, loi: ds });
    const daKiemHet = body.daKiemHet === true;
    if (!ds.length && !daKiemHet) return json(400, { ok: false, loi: 'Chưa có số nào thay đổi.' });
    const kq = await luuTonKho(d, ds, daKiemHet);
    if (kq.xungDot.length) {
      return json(409, { ok: false, loi: `Chưa lưu: có người vừa sửa ${kq.xungDot.map((k) => k.replace('|', ', ')).join('; ')}. Hãy tải lại trang để xem số mới.` });
    }
    daGhi = kq.daGhi;
  }

  // Link xem trước không dùng KV: trang tự đọc D1 mỗi lần mở nên đã có số mới.
  if (laXemTruoc(ctx.url)) return json(200, { ok: true, daGhi, xemTruoc: true });
  return json(200, { ok: true, daGhi, trang: await xuatBan(ctx, 'kho', TRANG_KHO) });
};

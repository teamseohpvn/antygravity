// Dựng lại từng trang từ D1 rồi lưu HTML vào KV. Khách nhận bản mới mà không phải build lại cả site.
import type { APIContext } from 'astro';
import { ghiTrang, laXemTruoc } from './trang-tinh';

export interface KetQuaXuatBan { path: string; ok: boolean; luc?: string; loi?: string }

export async function xuatBan(ctx: APIContext, nguoi: string, trang: readonly string[]): Promise<KetQuaXuatBan[]> {
  const ketQua: KetQuaXuatBan[] = [];
  for (const path of trang) {
    try {
      if (laXemTruoc(ctx.url)) throw new Error('Đang mở bằng link xem trước: hãy lưu trên tên miền chính.');
      ctx.locals.taoLaiTrangTinh = true;
      const res = await ctx.rewrite(new Request(new URL(path, ctx.url), { method: 'GET' }));
      const html = await res.text();
      if (res.status !== 200 || !html.includes('</html>')) throw new Error(`render trả ${res.status}`);
      const meta = await ghiTrang(path, html, nguoi);
      ketQua.push({ path, ok: true, luc: meta.luc });
    } catch (e: any) {
      console.error('xuat-ban', path, e);
      ketQua.push({ path, ok: false, loi: String(e?.message ?? e) });
    } finally {
      ctx.locals.taoLaiTrangTinh = false;
    }
  }
  return ketQua;
}

// Tồn kho theo 3 kho, lưu trong D1 (bảng ton_kho), nhập ở /admin/kho, hiện ở cột "Có sẵn tại kho" của bảng giá mỡ.
import { env } from 'cloudflare:workers';
import { tachCauLenh } from './khoi-tao';
import bangSql from '../../migrations/0004_ton_kho.sql?raw';

/** Thứ tự kho phải khớp thứ tự cột trong bảng ton_kho. */
export const KHO = ['Hải Dương', 'Quán Trữ, Kiến An', 'Như Quỳnh'] as const;
export const SO_TOI_DA = 9999;

export type BaSo = [number, number, number];
export interface TonKho { so: BaSo; capNhat: string }
export interface ThayDoi { khoa: string; so: BaSo; cu: BaSo | null }

/** Khóa của một dòng giá. Tên trên bảng công khai có thể kèm "(chịu nhiệt)", bỏ đi để khớp với trang quản trị. */
export const khoaTon = (ten: string, quyCach: string) => `${ten.replace(' (chịu nhiệt)', '')}|${quyCach}`;

/** Ví dụ "08:30 ngày 24/12/2026", giờ Việt Nam. */
export function gioCapNhat(iso: string): string {
  const [ngay, gio] = new Date(Date.parse(iso) + 7 * 3600_000).toISOString().split('T');
  return `${gio.slice(0, 5)} ngày ${ngay.split('-').reverse().join('/')}`;
}

const db = () => (env as unknown as { DB?: D1Database }).DB;

let daTaoBang = false;
export async function damBaoBangTon(d: D1Database): Promise<void> {
  if (daTaoBang) return;
  await d.batch(tachCauLenh(bangSql).map((c) => d.prepare(c)));
  daTaoBang = true;
}

type Hang = { khoa: string; hai_duong: number; quan_tru: number; nhu_quynh: number; cap_nhat: string };

export async function docTonKho(d: D1Database): Promise<Map<string, TonKho>> {
  await damBaoBangTon(d);
  const { results } = await d.prepare('SELECT * FROM ton_kho').all<Hang>();
  return new Map(results.map((r) => [r.khoa, { so: [r.hai_duong, r.quan_tru, r.nhu_quynh], capNhat: r.cap_nhat }]));
}

/**
 * Cho trang công khai. Khi đang xuất bản (batBuoc) thì D1 lỗi phải báo lỗi, để không ghi đè trang tốt bằng trang thiếu số.
 * Khách mở trang bình thường mà D1 lỗi: trả bảng rỗng, trang ghi "Hỏi kho".
 */
export async function docTonKhoCongKhai(batBuoc: boolean): Promise<Map<string, TonKho>> {
  try {
    const d = db();
    if (!d) throw new Error('Chưa gắn D1 (binding DB).');
    return await docTonKho(d);
  } catch (e) {
    if (batBuoc) throw e;
    console.error('ton-kho: không đọc được D1', e);
    return new Map();
  }
}

export const docLichSuTon = async (d: D1Database, soDong = 20) =>
  (await d.prepare('SELECT khoa, cu, moi, luc FROM lich_su_ton_kho ORDER BY id DESC LIMIT ?1').bind(soDong)
    .all<{ khoa: string; cu: string | null; moi: string | null; luc: string }>()).results;

const laBaSo = (v: unknown): v is BaSo =>
  Array.isArray(v) && v.length === KHO.length && v.every((n) => Number.isInteger(n) && n >= 0 && n <= SO_TOI_DA);

/** Kiểm dữ liệu gửi lên. Trả chuỗi lỗi nếu sai. */
export function docThayDoi(raw: unknown, khoaHopLe: Set<string>): ThayDoi[] | string {
  if (!Array.isArray(raw) || raw.length > 500) return 'Dữ liệu không hợp lệ.';
  const ds: ThayDoi[] = [];
  const daCo = new Set<string>();
  for (const x of raw) {
    const khoa = String(x?.khoa ?? '');
    if (!khoaHopLe.has(khoa) || daCo.has(khoa)) return `Mặt hàng không hợp lệ: ${khoa.slice(0, 80)}`;
    if (!laBaSo(x.so)) return `${khoa.replace('|', ', ')}: cần nhập đủ 3 kho, số nguyên từ 0 đến ${SO_TOI_DA}.`;
    if (x.cu !== null && !laBaSo(x.cu)) return 'Dữ liệu không hợp lệ.';
    daCo.add(khoa);
    ds.push({ khoa, so: x.so, cu: x.cu });
  }
  return ds;
}

/**
 * Ghi số mới. Chỉ dòng đổi số được ghi giờ mới; daKiemHet = true thì mọi dòng đã nhập đều ghi giờ mới.
 * Trả danh sách khóa bị người khác sửa trước (không ghi gì khi có xung đột).
 */
export async function luuTonKho(d: D1Database, ds: ThayDoi[], daKiemHet: boolean): Promise<{ xungDot: string[]; daGhi: number }> {
  const hienTai = await docTonKho(d);
  const chuoi = (s: BaSo | null | undefined) => (s ? s.join('/') : null);
  const xungDot = ds.filter((x) => chuoi(hienTai.get(x.khoa)?.so) !== chuoi(x.cu)).map((x) => x.khoa);
  if (xungDot.length) return { xungDot, daGhi: 0 };
  const luc = new Date().toISOString();
  const lenh: D1PreparedStatement[] = [];
  const doi = ds.filter((x) => chuoi(x.so) !== chuoi(x.cu));
  for (const x of doi) {
    lenh.push(
      d.prepare(`INSERT INTO ton_kho (khoa, hai_duong, quan_tru, nhu_quynh, cap_nhat) VALUES (?1, ?2, ?3, ?4, ?5)
        ON CONFLICT(khoa) DO UPDATE SET hai_duong = excluded.hai_duong, quan_tru = excluded.quan_tru, nhu_quynh = excluded.nhu_quynh, cap_nhat = excluded.cap_nhat`)
        .bind(x.khoa, ...x.so, luc),
      d.prepare('INSERT INTO lich_su_ton_kho (khoa, cu, moi, luc) VALUES (?1, ?2, ?3, ?4)').bind(x.khoa, chuoi(x.cu), chuoi(x.so), luc),
    );
  }
  if (daKiemHet) {
    lenh.push(
      d.prepare('UPDATE ton_kho SET cap_nhat = ?1').bind(luc),
      d.prepare("INSERT INTO lich_su_ton_kho (khoa, cu, moi, luc) VALUES ('*', NULL, NULL, ?1)").bind(luc),
    );
  }
  if (lenh.length) await d.batch(lenh);
  return { xungDot: [], daGhi: doi.length };
}

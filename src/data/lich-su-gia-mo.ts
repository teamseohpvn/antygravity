// Lịch sử giá 12 tháng của từng mã mỡ, vẽ thành biểu đồ mờ trong cột "Khoảng giá" (chỉ trên máy tính).
// 04/12/2026: CHƯA CÓ SỐ LIỆU THẬT. Người dùng sẽ gửi sau; tới lúc đó dùng số minh họa sinh cố định theo tên mã.
// Khi có số thật: điền LICH_SU_THAT[tên mã] = 13 giá (đ/kg hoặc đ/xô, đ/phuy, miễn cùng một đơn vị),
// từ tháng 12 năm trước tới tháng này, rồi đặt MINH_HOA = false.
// 10/12/2026: tắt số minh họa (không đưa số không có thật lên trang). Bật lại khi có LICH_SU_THAT.
export const MINH_HOA = false;
export const SO_THANG = 13;

export const LICH_SU_THAT: Record<string, number[]> = {};

/** Số minh họa: bước đi ngẫu nhiên có hạt giống theo tên mã, nên lần build nào cũng ra cùng một đường. */
function minhHoa(ten: string): number[] {
  let h = 2166136261;
  for (const c of ten) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const ngauNhien = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 1000) / 1000;
  const ds = [100];
  for (let i = 1; i < SO_THANG; i++) ds.push(ds[i - 1] * (1 + (ngauNhien() - 0.3) * 0.03));
  return ds;
}

export function lichSuGia(ten: string): number[] | undefined {
  return LICH_SU_THAT[ten] ?? (MINH_HOA ? minhHoa(ten) : undefined);
}

/** Đường và vùng tô của biểu đồ trong khung 120 × 40, kèm % thay đổi sau 12 tháng. */
export function veBieuDo(ds: number[]) {
  const min = Math.min(...ds), max = Math.max(...ds), cao = max - min || 1;
  const diem = ds.map((v, i) => [(i / (ds.length - 1)) * 120, 36 - ((v - min) / cao) * 28]);
  const duong = diem.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return { duong, vung: `${duong} L120 40 L0 40 Z`, doi: Math.round(((ds.at(-1)! - ds[0]) / ds[0]) * 100) };
}

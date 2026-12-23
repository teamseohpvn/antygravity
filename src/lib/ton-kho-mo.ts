// Tồn kho mỡ, hiện ở cột "Có sẵn tại kho". Số liệu nằm trong src/data/ton-kho-mo.json, sửa mỗi ngày rồi đẩy lên để trang build lại.
// - ton: khóa "tên mỡ|quy cách", giá trị [Hải Dương, Quán Trữ, Như Quỳnh], đơn vị là phuy, xô hoặc thùng theo quy cách.
// - cap_nhat: giờ kho chốt số. PHẢI đổi khi đổi số; không lấy giờ build, vì build lại không có nghĩa là kho đã kiểm.
// - so_mau: true khi còn là số mẫu, trang sẽ ghi rõ "số mẫu". Điền số thật xong mới đổi thành false. Không đăng trang khi còn true.
import duLieu from '../data/ton-kho-mo.json';

export const KHO_MO = ['Hải Dương', 'Quán Trữ, Kiến An', 'Như Quỳnh'] as const;
export const TON_SO_MAU: boolean = duLieu.so_mau;
export const TON_CAP_NHAT = duLieu.cap_nhat;
const [ngay, gio] = duLieu.cap_nhat.split('T');
/** Ví dụ "08:30 ngày 24/12/2026". */
export const TON_CAP_NHAT_CHU = `${gio.slice(0, 5)} ngày ${ngay.split('-').reverse().join('/')}`;

const ton = duLieu.ton as Record<string, number[]>;
/** Số lượng theo từng kho; undefined khi chưa có số liệu cho dòng đó. */
export function tonKhoMo(ten: string, quyCach: string) {
  const so = ton[`${ten.replace(' (chịu nhiệt)', '')}|${quyCach}`];
  if (!so) return undefined;
  if (so.length !== KHO_MO.length || so.some((n) => !Number.isInteger(n) || n < 0)) throw new Error(`Tồn kho sai định dạng: ${ten} | ${quyCach}`);
  return KHO_MO.map((kho, i) => ({ kho, so: so[i] }));
}

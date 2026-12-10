// Lịch sử giá của từng mã mỡ, vẽ thành biểu đồ mờ trong cột "Khoảng giá" (chỉ trên máy tính).
//
// 10/12/2026:
// - Mỡ quốc tế (Shell): số THẬT, giá bán lẻ công khai ở nước ngoài, có ngày và nguồn (xem NUOC_NGOAI).
//   Đây là xu hướng giá thị trường nước ngoài, KHÔNG phải giá kho HT VINA.
// - Mỡ trong nước và Sinopec: CHƯA CÓ SỐ THẬT (người dùng gửi sau; Sinopec không tìm được nơi bán
//   nước ngoài có lưu giá theo thời gian). Tạm vẽ số minh họa khi MINH_HOA = true.
//   PHẢI đặt MINH_HOA = false (hoặc điền số thật) trước khi đưa trang lên bản thật.
export const MINH_HOA = true;

export type DiemGia = { ngay: string; gia: number };
export type NguonGia = {
  noiBan: string;       // nơi bán, ví dụ "Viva Energy (Úc)"
  tien: string;         // đơn vị tiền
  goi: string;          // quy cách và thuế, ví dụ "xô 18 kg, gồm GST"
  url: string;          // trang sản phẩm hiện tại
  diem: (DiemGia & { luuTru?: string })[]; // luuTru: link ảnh lưu Wayback cho điểm đó
};
export type LichSu = { diem: DiemGia[]; thuc: boolean; nguon?: NguonGia };

const VIVA = 'https://shoplubricants.vivaenergy.com.au/shop/products/grease/';
const WB = 'https://web.archive.org/web/';

/** Giá bán lẻ công khai ở nước ngoài, mỗi điểm là một ngày có ảnh lưu (Wayback) hoặc ngày chúng tôi xem trực tiếp. */
export const NUOC_NGOAI: Record<string, NguonGia> = {
  'Shell Gadus S2 V220 2': {
    noiBan: 'Viva Energy (Úc)', tien: 'AUD', goi: 'xô 18 kg, gồm GST',
    url: `${VIVA}shell-gadus-s2-v220-2-18kg-300011612`,
    diem: [
      { ngay: '2025-11-20', gia: 285.94, luuTru: `${WB}20251120074818/${VIVA}shell-gadus-s2-v220-2-18kg-300011612` },
      { ngay: '2026-01-17', gia: 285.94, luuTru: `${WB}20260117122511/${VIVA}shell-gadus-s2-v220-2-18kg-300011612` },
      { ngay: '2026-12-10', gia: 314.95 },
    ],
  },
  'Shell Gadus S3 V220C 2': {
    noiBan: 'Viva Energy (Úc)', tien: 'AUD', goi: 'xô 18 kg, gồm GST',
    url: `${VIVA}shell-gadus-s3-v220c-2-18kg-300011648`,
    diem: [
      { ngay: '2025-11-20', gia: 325.94, luuTru: `${WB}20251120074919/${VIVA}shell-gadus-s3-v220c-2-18kg-300011648` },
      { ngay: '2026-01-17', gia: 325.94, luuTru: `${WB}20260117132231/${VIVA}shell-gadus-s3-v220c-2-18kg-300011648` },
      { ngay: '2026-12-10', gia: 354.95 },
    ],
  },
};

/** Khung thời gian chung của mọi biểu đồ. */
const DAU = Date.parse('2025-11-20'), CUOI = Date.parse('2026-12-10');
const SO_THANG = 13;

/** Số minh họa: bước đi ngẫu nhiên có hạt giống theo tên mã, nên lần build nào cũng ra cùng một đường. */
function minhHoa(ten: string): DiemGia[] {
  let h = 2166136261;
  for (const c of ten) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const ngauNhien = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 1000) / 1000;
  const ds: DiemGia[] = [];
  let gia = 100;
  for (let i = 0; i < SO_THANG; i++) {
    if (i) gia *= 1 + (ngauNhien() - 0.3) * 0.03;
    ds.push({ ngay: new Date(DAU + ((CUOI - DAU) * i) / (SO_THANG - 1)).toISOString().slice(0, 10), gia });
  }
  return ds;
}

export function lichSuGia(ten: string): LichSu | undefined {
  const n = NUOC_NGOAI[ten] ?? NUOC_NGOAI[ten.replace(/\s*\(.*\)$/, '')]; // tên trên bảng có thể kèm "(chịu nhiệt)"
  if (n) return { diem: n.diem, thuc: true, nguon: n };
  return MINH_HOA ? { diem: minhHoa(ten), thuc: false } : undefined;
}

/** Đường và vùng tô trong khung 120 × 40 (trục ngang theo ngày), kèm % thay đổi từ điểm đầu tới điểm cuối. */
export function veBieuDo(ls: LichSu) {
  const ds = ls.diem;
  const gia = ds.map((d) => d.gia);
  const min = Math.min(...gia), max = Math.max(...gia), cao = max - min || 1;
  const x = (ngay: string) => ((Date.parse(ngay) - DAU) / (CUOI - DAU)) * 120;
  const diem = ds.map((d) => [x(d.ngay), 36 - ((d.gia - min) / cao) * 28]);
  const duong = diem.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(' ');
  const [x0] = diem[0], [x1] = diem.at(-1)!;
  const tuThang = ds[0].ngay.slice(5, 7) + '/' + ds[0].ngay.slice(0, 4);
  return {
    duong,
    vung: `${duong} L${x1.toFixed(1)} 40 L${x0.toFixed(1)} 40 Z`,
    doi: Math.round(((gia.at(-1)! - gia[0]) / gia[0]) * 100),
    tuThang,
    thuc: ls.thuc,
    nguon: ls.nguon,
  };
}

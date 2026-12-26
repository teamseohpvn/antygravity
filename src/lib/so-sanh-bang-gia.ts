// Dữ liệu cho chức năng "So sánh các mã dầu đã chọn" trên trang báo giá dầu thủy lực.
// Số kỹ thuật chép từ `specs` của trang sản phẩm (theo TDS hãng). Không có số thì để trống, không tự suy từ cấp khác.
import type { DongGiaCongKhai } from './gia';
import { fmtKhoang } from './gia-tinh';

type Spec = { name: string; value: string; method?: string };
interface SanPhamTds { specs?: Spec[]; standards?: string[]; vg?: number; tds_url?: string }

export interface GiaSoSanh { chu: string; thap: number; het: boolean }
export interface DongSoSanh {
  ten: string; hang: string; nguon: string; vg: string; url?: string; phuy?: GiaSoSanh; xo?: GiaSoSanh;
  /** Giá trị theo đúng thứ tự COT_KY_THUAT. Rỗng là hãng không công bố hoặc chưa có số. */
  so: string[];
  tds?: string; xemNhanh?: string;
}

const COT: [string, RegExp][] = [
  ['Độ nhớt ở 40 °C', /^Độ nhớt (động học )?ở 40/],
  ['Độ nhớt ở 100 °C', /^Độ nhớt (động học )?ở 100/],
  ['Chỉ số độ nhớt (VI)', /^Chỉ số độ nhớt/],
  ['Điểm chớp cháy', /^(Điểm|Nhiệt độ) chớp cháy/],
  ['Điểm đông đặc', /^(Điểm|Nhiệt độ) đông đặc/],
  ['Tách nước ở 54 °C', /^Tách nước/],
];
export const COT_KY_THUAT = [...COT.map(([ten]) => ten), 'Tiêu chuẩn'];

// Cấp 46 có số riêng trong bảng "chọn 46 hay 68" trên trang sản phẩm của mã (chép từ TDS hãng). Mã khác: chưa có số cấp 46.
const SO_46: Record<string, string[]> = {
  'Castrol Hyspin AWS 46': ['46 mm²/s', '6,7 mm²/s', '', '215 °C', '-24 °C', ''],
  'ENEOS Super Hyrando 46': ['46,5 mm²/s', '6,89 mm²/s', '103', '242 °C', '-27,5 °C', ''],
};

function layTds(sp: SanPhamTds | undefined, mau: RegExp, ten: string, cap: string): string {
  const s = sp?.specs?.find((x) => mau.test(x.name));
  if (!s) return '';
  // Chỉ tiêu ghi riêng cho một bản, ví dụ "(Spinax AW Super 68)", thì không dùng cho bản thường.
  if (/\(Spinax AW Super/.test(s.name) && !/Super/.test(ten)) return '';
  // Ô ghi nhiều cấp: "46: 46,5 · 68: 68,2 mm²/s".
  if (/^\d+: /.test(s.value)) {
    const phan = s.value.split('·').map((p) => p.trim());
    const v = phan.find((p) => p.startsWith(`${cap}: `))?.slice(cap.length + 2);
    if (!v) return '';
    const donVi = phan.at(-1)!.match(/(mm²\/s|°C|cSt|g\/cm³)$/)?.[1];
    return donVi && !v.endsWith(donVi) ? `${v} ${donVi}` : v;
  }
  // Số của trang là của cấp ghi ở `vg` (68), không mượn cho cấp 46.
  if (String(sp!.vg) !== cap) return '';
  const phut = s.value.match(/^40-40-0 \((\d+)\)$/); // Cosmo ghi "dầu-nước-nhũ (phút)"
  return phut ? `${phut[1]} phút` : s.value.replace(/ cSt$/, ' mm²/s'); // 1 cSt = 1 mm²/s, ghi chung một đơn vị để dễ so
}

export function dsSoSanh(
  rows: DongGiaCongKhai[],
  sanPham: { id: string; data: SanPhamTds & { category: string } }[],
  o: { laXo: (r: DongGiaCongKhai) => boolean; hetHang: (r: DongGiaCongKhai) => boolean; xemNhanh: Set<string> },
): DongSoSanh[] {
  const kq = new Map<string, DongSoSanh>();
  for (const r of rows) {
    const cap = /\d+/.exec(r.cap ?? '')?.[0] ?? '';
    const sp = sanPham.find((p) => p.id === r.trang);
    let d = kq.get(r.ten);
    if (!d) {
      const so46 = cap === '46' ? SO_46[r.ten] : undefined;
      const chuan = (sp?.data.standards ?? []).filter((s) => /11158|51524|6743|\bHM\b|HLP/.test(s)).slice(0, 3).join(', ');
      d = {
        ten: r.ten, hang: r.hang, vg: cap, nguon: r.nguon === 'nhap-khau' ? 'Nhập khẩu' : 'Trong nước',
        url: sp ? `/${sp.data.category}/${sp.id}` : undefined,
        so: [...COT.map(([, mau], i) => so46 ? so46[i] : layTds(sp?.data, mau, r.ten, cap)), chuan],
        tds: sp?.data.tds_url,
        xemNhanh: cap === '68' && r.trang && o.xemNhanh.has(r.trang) ? r.trang : undefined,
      };
      kq.set(r.ten, d);
    }
    if (r.thap_don_vi && r.cao_don_vi) {
      d[o.laXo(r) ? 'xo' : 'phuy'] = { chu: fmtKhoang(r.thap_don_vi, r.cao_don_vi), thap: r.thap_don_vi, het: o.hetHang(r) };
    }
  }
  return [...kq.values()];
}

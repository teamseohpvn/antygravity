// Dữ liệu bảng so sánh mỡ, hộp TDS và công cụ chọn mỡ trên trang báo giá mỡ. Số chép từ `specs` trang sản phẩm.
import type { DongGiaCongKhai } from './gia';
import { fmtKhoang } from './gia-tinh';
import type { DongSoSanh } from './so-sanh-bang-gia';

type Spec = { name: string; value: string; method?: string };
interface Sp { id: string; data: { title: string; category: string; specs?: Spec[]; standards?: string[]; tds_url?: string; tds_date?: string; base_oil?: string } }

const COT: [string, RegExp][] = [
  ['Chất làm đặc', /^(Chất làm đặc|Loại xà phòng)/],
  ['Độ nhớt dầu gốc ở 40 °C', /^Độ nhớt dầu gốc ở 40/],
  ['Độ xuyên kim (0,1 mm)', /^Độ (xuyên kim|lún kim)(?!.*100\.000)/],
  ['Nhiệt độ nhỏ giọt', /^(Nhiệt độ|Điểm) nhỏ giọt/],
  ['Nhiệt độ làm việc', /^Nhiệt độ làm việc/],
  ['Tải 4 bi', /^Tải (hàn dính )?4 bi/],
];
export const COT_MO = COT.map(([t]) => t);

// Dòng giá mà bảng thông số của trang sản phẩm không có số riêng.
const thieu = (ten: string) =>
  /Crystal Grease NLGI 2$/.test(ten) ? 'Trang sản phẩm mới chép cột NLGI 3 của TDS. Số của NLGI 2 xem trong file PDF của hãng.'
  : /Lithium Grease L0+$/.test(ten) ? 'Hãng chỉ công bố bảng chỉ tiêu cho L3, L4. Cần số riêng của L00, L0, hãy liên hệ chúng tôi.'
  : undefined;
const tenGoc = (ten: string) => ten.replace(/ \(chịu nhiệt\)$/, '');
const nhanCap = (ten: string) => /(L\d+|No\d|NLGI \d|T3)$/.exec(tenGoc(ten))?.[1] ?? '';

function lay(sp: Sp | undefined, mau: RegExp, r: DongGiaCongKhai): string {
  const s = sp?.data.specs?.find((x) => mau.test(x.name));
  if (!s) return '';
  const nhan = nhanCap(r.ten);
  if (thieu(r.ten) && !/^(Chất làm đặc|Loại xà phòng)/.test(s.name)) return '';
  // Chỉ tiêu ghi riêng cho một độ đặc, ví dụ "(No2)", "(NLGI 3)".
  const rieng = /\((No\d|NLGI \d)\)$/.exec(s.name)?.[1];
  if (rieng && rieng !== nhan) return '';
  const bo = (v: string) => v.replace(/ *(\(0,1 mm\)|× 0,1 mm)$/, '').replace(/ cSt$/, ' mm²/s');
  if (/^(L\d|No\d|NLGI \d): /.test(s.value) && !/, NLGI/.test(r.ten)) {
    const v = s.value.split('·').map((x) => x.trim()).find((x) => x.startsWith(`${nhan}: `));
    return v ? bo(v.slice(nhan.length + 2)) : '';
  }
  return bo(s.value);
}

/** Khóa hộp TDS của một dòng giá: dòng thiếu số riêng có khóa riêng để không hiện nhầm bảng của độ đặc khác. */
export const khoaTdsMo = (r: DongGiaCongKhai) => (thieu(r.ten) ? `${r.trang}~${nhanCap(r.ten).replace(' ', '')}` : r.trang ?? '');

export function tdsNhanhMo(rows: DongGiaCongKhai[], sanPham: Sp[]) {
  const kq: Record<string, { ten: string; url: string; tdsUrl?: string; pdfNoiBo: boolean; tdsNgay?: string; ghi?: string; chuan: string[]; goc?: string; specs: Spec[] }> = {};
  for (const r of rows) {
    const sp = sanPham.find((p) => p.id === r.trang);
    if (!sp?.data.specs?.length) continue;
    const ghi = thieu(r.ten);
    kq[khoaTdsMo(r)] ??= {
      ten: ghi ? `mỡ ${tenGoc(r.ten)}` : sp.data.title, url: `/${sp.data.category}/${sp.id}`, tdsUrl: sp.data.tds_url,
      pdfNoiBo: !!sp.data.tds_url?.startsWith('/') && sp.data.tds_url.endsWith('.pdf'),
      tdsNgay: sp.data.tds_date, ghi, chuan: ghi ? [] : sp.data.standards ?? [], goc: sp.data.base_oil, specs: ghi ? [] : sp.data.specs,
    };
  }
  return kq;
}

export function dsSoSanhMo(rows: DongGiaCongKhai[], sanPham: Sp[]): DongSoSanh[] {
  const kq = new Map<string, DongSoSanh>();
  for (const r of rows) {
    const sp = sanPham.find((p) => p.id === r.trang);
    let d = kq.get(r.ten);
    if (!d) {
      d = {
        ten: r.ten, hang: r.hang, vg: (r.cap ?? '').replace('NLGI ', ''), nguon: r.nguon === 'nhap-khau' ? 'Nhập khẩu' : 'Trong nước',
        url: sp ? `/${sp.data.category}/${sp.id}` : undefined,
        so: COT.map(([, mau]) => lay(sp, mau, r)), tds: sp?.data.tds_url, xemNhanh: sp?.data.specs?.length ? khoaTdsMo(r) : undefined,
      };
      kq.set(r.ten, d);
    }
    if (!r.thap_don_vi || !r.cao_don_vi) continue;
    const o = /phuy/i.test(r.quy_cach) ? 'phuy' : 'xo';
    const chu = `${fmtKhoang(r.thap_don_vi, r.cao_don_vi)}${o === 'xo' ? ` (${r.quy_cach.toLowerCase()})` : ''}`;
    const cu = d[o];
    d[o] = cu ? { chu: `${cu.chu}\n${chu}`, thap: Math.min(cu.thap, r.thap_don_vi), het: false } : { chu, thap: r.thap_don_vi, het: false };
  }
  return [...kq.values()];
}

export interface MaMo { ten: string; nlgi: string; tMax: number; khoa?: string; url?: string; goi: { qc: string; kg: number; thap: number; cao: number }[] }
/** Mã có nhiệt độ làm việc trên TDS, cho công cụ chọn mỡ. Mã hãng không công bố (PVOIL) không vào danh sách gợi ý. */
export function dsChonMo(rows: DongGiaCongKhai[], sanPham: Sp[], kg: (qc: string) => number | null): MaMo[] {
  const kq = new Map<string, MaMo>();
  for (const r of rows) {
    const sp = sanPham.find((p) => p.id === r.trang);
    const v = sp?.data.specs?.find((x) => /^Nhiệt độ làm việc/.test(x.name))?.value;
    const tMax = Number(/đến (\d+) °C/.exec(v ?? '')?.[1]);
    const k = kg(r.quy_cach);
    if (!tMax || !k || !r.thap || !r.cao || thieu(r.ten)) continue;
    const m = kq.get(r.ten) ?? { ten: r.ten, nlgi: (r.cap ?? '').replace('NLGI ', ''), tMax, khoa: khoaTdsMo(r), url: `/${sp!.data.category}/${sp!.id}`, goi: [] };
    m.goi.push({ qc: r.quy_cach, kg: k, thap: r.thap, cao: r.cao });
    kq.set(r.ten, m);
  }
  return [...kq.values()];
}

/** Cách mua rẻ nhất (tính ở mức giá thấp) cho `can` kg: toàn phuy, toàn gói nhỏ, hoặc phuy + gói nhỏ. */
export function cachMua(goi: MaMo['goi'], can: number) {
  const phuy = goi.find((g) => /phuy/i.test(g.qc));
  const nho = goi.filter((g) => g !== phuy);
  const pa: { g: MaMo['goi'][number]; n: number }[][] = nho.map((g) => [{ g, n: Math.ceil(can / g.kg) }]);
  if (phuy) {
    pa.push([{ g: phuy, n: Math.ceil(can / phuy.kg) }]);
    const n = Math.floor(can / phuy.kg);
    if (n) nho.forEach((g) => { const le = can - n * phuy.kg; pa.push([{ g: phuy, n }, ...(le > 0 ? [{ g, n: Math.ceil(le / g.kg) }] : [])]); });
  }
  const tinh = (ds: typeof pa[number], k: 'thap' | 'cao') => ds.reduce((t, x) => t + x.g[k] * x.n, 0);
  return pa.map((ds) => ({ ds, thap: tinh(ds, 'thap'), cao: tinh(ds, 'cao'), kg: ds.reduce((t, x) => t + x.g.kg * x.n, 0) }))
    .sort((a, b) => a.thap - b.thap || a.kg - b.kg)[0];
}

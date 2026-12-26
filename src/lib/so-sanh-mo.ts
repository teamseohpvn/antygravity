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
  /Crystal Grease NLGI 2$/.test(ten) ? 'Số chép từ cột NLGI 2 của TDS Sinopec 10/2012. Bản Singapore 03/2017 ghi khác (lithium/canxi, nhỏ giọt 197 °C). Chúng tôi đang chờ nhà cung cấp xác nhận bản dùng cho lô đang bán.'
  : /Lithium Grease L0+$/.test(ten) ? 'Hãng chỉ công bố bảng chỉ tiêu cho L3, L4. Cần số riêng của L00, L0, hãy liên hệ chúng tôi.'
  : undefined;
// Cột NLGI 2 của public/tai-lieu/tds/sinopec-crystal-grease.pdf (10/2012).
const CRYSTAL_2: Spec[] = [
  { name: 'Độ đặc/độ sệt NLGI', value: '2' },
  { name: 'Chất làm đặc', value: 'Xà phòng lithium' },
  { name: 'Độ nhớt dầu gốc ở 100 °C', value: '9–13 cSt', method: 'ASTM D445' },
  { name: 'Độ xuyên kim ở 25 °C, sau 60 lần giã', value: '265–290 (0,1 mm)', method: 'ASTM D217' },
  { name: 'Độ xuyên kim ở 25 °C, sau 100.000 lần giã', value: '296 (0,1 mm)', method: 'ASTM D217' },
  { name: 'Độ phân tách dầu ở 100 °C, 24 giờ', value: 'Tối đa 1,5 % khối lượng', method: 'FTMS 791C-321.3' },
  { name: 'Nhiệt độ nhỏ giọt', value: 'Tối thiểu 175 °C', method: 'ASTM D566' },
  { name: 'Rửa trôi bởi nước, 79 °C, 1 giờ', value: '1 % khối lượng', method: 'ASTM D1264' },
  { name: 'Nhiệt độ làm việc', value: '-20 °C đến 120 °C' },
];
const specsCua = (sp: Sp | undefined, r: DongGiaCongKhai) => (/Crystal Grease NLGI 2$/.test(r.ten) ? CRYSTAL_2 : sp?.data.specs);

const tenGoc = (ten: string) => ten.replace(/ \(chịu nhiệt\)$/, '');
const nhanCap = (ten: string) => /(L\d+|No\d|NLGI \d|T3)$/.exec(tenGoc(ten))?.[1] ?? '';

function lay(sp: Sp | undefined, mau: RegExp, r: DongGiaCongKhai): string {
  const s = specsCua(sp, r)?.find((x) => mau.test(x.name));
  if (!s) return '';
  const nhan = nhanCap(r.ten);
  if (thieu(r.ten) && specsCua(sp, r) !== CRYSTAL_2 && !/^(Chất làm đặc|Loại xà phòng)/.test(s.name)) return '';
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
      tdsNgay: specsCua(sp, r) === CRYSTAL_2 ? 'Sinopec Crystal Grease, cột NLGI 2, phát hành 10/2012' : sp.data.tds_date, ghi, chuan: ghi ? [] : sp.data.standards ?? [], goc: sp.data.base_oil, specs: specsCua(sp, r) === CRYSTAL_2 ? CRYSTAL_2 : ghi ? [] : sp.data.specs,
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
    if (!tMax || !k || !r.thap || !r.cao || thieu(r.ten) || KHONG_RIENG.test(r.ten)) continue;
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

// Bản TDS và ngày xem của từng trang sản phẩm. Chỉ đổi ngày khi đã mở lại tài liệu.
export const TDS_BAN: Record<string, string> = {
  'calix-ceno-grease': 'Trang hãng không ghi ngày, số tra 10/2026',
  'licas-grease': 'Trang hãng ghi 29/06/2023',
  'pvoil-pv-grease': 'Trang hãng không ghi ngày, số tra 10/2026',
  'shell-gadus-s2-v220-2': 'Bản v3.1, 03/07/2016',
  'shell-gadus-s3-v220c-2': 'Bản công khai, không ghi ngày',
  'sinopec-crystal-grease-nlgi-3': 'Phát hành 10/2012',
  'sinopec-crystal-grease-t3': 'Phát hành 10/2012',
  'sinopec-golden-grease': 'Phát hành 11/2022',
  'vhp-caxilium-grease': 'Trang hãng ghi 27/06/2023',
  'vhp-lithium-grease': 'Trang hãng ghi 29/06/2023',
  'vhp-mp-grease': 'PDF tạo 29/02/2024',
  'vhp-opal-grease': 'Trang hãng ghi 27/06/2023',
};
export const TDS_NGAY_XEM = '2026-12-03';
/** Shell S3: trang sản phẩm chưa có link, đây là bản TDS Shell do LubeFinder đăng lại. */
export const TDS_LINK_BO_SUNG: Record<string, string> = { 'shell-gadus-s3-v220c-2': 'https://www.lubefinder.com/document/Shell_Gadus_S3_V220C_2_TDS.pdf' };
const EP: Record<string, string> = {
  'shell-gadus-s2-v220-2': 'Có', 'shell-gadus-s3-v220c-2': 'Có',
  'sinopec-crystal-grease-nlgi-3': 'Không ghi; hãng không khuyên dùng cho tải cao', 'sinopec-crystal-grease-t3': 'Không ghi; hãng không khuyên dùng cho tải cao',
};
// Trang hãng chỉ công bố Caxilium No2 và Opal NLGI 3, không lấy số đó cho mã khác độ đặc.
const KHONG_RIENG = /Caxilium Grease No3$|Opal Grease NLGI 4$/;
export interface DongThongSo { ten: string; url?: string; lamDac: string; dauGoc: string; nhoGiot: string; xuyenKim: string; lamViec: string; ep: string; ban: string; tds?: string; khoa?: string }
/** Bảng thông số mọi mã trong bảng giá. Ô trống của TDS ghi rõ, không tự điền. */
export function dsThongSo(rows: DongGiaCongKhai[], sanPham: Sp[]): DongThongSo[] {
  const kq = new Map<string, DongThongSo>();
  for (const r of rows) {
    if (kq.has(r.ten)) continue;
    const sp = sanPham.find((p) => p.id === r.trang);
    if (!sp?.data.specs?.length) continue;
    const cs = (ten: string) => { const [, mau] = COT.find(([t]) => t === ten)!; return { v: lay(sp, mau, r), pp: specsCua(sp, r)?.find((x) => mau.test(x.name))?.method }; };
    const so = (ten: string) => { const { v, pp } = cs(ten); return v ? `${v}${pp ? ` (${pp})` : ''}` : 'Chưa có số riêng'; };
    const v100 = lay(sp, /^Độ nhớt dầu gốc ở 100/, r);
    const v40 = cs('Độ nhớt dầu gốc ở 40 °C').v;
    kq.set(r.ten, {
      ten: r.ten, url: `/${sp.data.category}/${sp.id}`, lamDac: cs('Chất làm đặc').v || 'Chưa có số riêng',
      dauGoc: v40 ? `${v40} ở 40 °C${v100 ? `; ${v100} ở 100 °C` : ''} (ASTM D445)` : v100 ? `${v100} ở 100 °C (ASTM D445)` : 'Chưa có số riêng',
      nhoGiot: so('Nhiệt độ nhỏ giọt'), xuyenKim: so('Độ xuyên kim (0,1 mm)'), lamViec: (!KHONG_RIENG.test(r.ten) && cs('Nhiệt độ làm việc').v) || 'Chưa có số riêng',
      ep: KHONG_RIENG.test(r.ten) || /Lithium Grease L0+$/.test(r.ten) ? 'Chưa có số riêng' : EP[r.trang ?? ''] ?? 'Không ghi', ban: KHONG_RIENG.test(r.ten) ? 'Chưa có TDS riêng' : TDS_BAN[r.trang ?? ''] ?? sp.data.tds_date ?? 'Không ghi ngày', tds: TDS_LINK_BO_SUNG[r.trang ?? ''] ?? sp.data.tds_url, khoa: khoaTdsMo(r),
    });
  }
  return [...kq.values()];
}

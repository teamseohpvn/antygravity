// Dữ liệu bảng giá NHÁP mỡ chịu nhiệt (/mo-chiu-nhiet-nhap), lập 24/12/2026.
//
// - Thông số (specs): số THẬT, chép từ tài liệu hãng ở `tds`, xem ngày 24/12/2026.
// - Giá, quy cách: DEMO do chủ site yêu cầu để xem bố cục, chưa phải giá kho HT VINA. Trừ Shell Gadus S3 V220C 2 (đọc từ gia-cong-khai.json).
// - Khi kho có hàng: thay giá thật, đổi demo thành false. Dòng demo: true tự biến mất trên bản build của nhánh main.
type Spec = { name: string; value: string; method?: string };
export type Goi = [quyCach: string, kg: number, thap: number, cao: number];
export interface MoNhiet {
  khoa: string; ten: string; hang: string; nlgi: string; nhom: number; demo: boolean;
  /** Trang sản phẩm đang có trên web. */
  trang?: string;
  goi: Goi[]; tds: string; ban: string; specs: Spec[];
}
export const NHOM_NHIET = ['Nóng liên tục tới 140 °C', 'Nóng liên tục tới 150–160 °C', 'Nóng trên 160 °C, tới 260 °C hoặc hơn'];
export const NGAY_XEM_TDS = '2026-12-24';

const s = (lamDac: string, v40: string, v100: string, xk: string, giot: [string, string], nhiet: string, tai?: [string, string], mau?: string): Spec[] => [
  { name: 'Chất làm đặc', value: lamDac },
  { name: 'Độ nhớt dầu gốc ở 40 °C', value: `${v40} mm²/s` },
  { name: 'Độ nhớt dầu gốc ở 100 °C', value: `${v100} mm²/s` },
  ...(xk ? [{ name: 'Độ xuyên kim sau 60 lần giã', value: `${xk} (0,1 mm)` }] : []),
  { name: 'Nhiệt độ nhỏ giọt', value: giot[0], method: giot[1] },
  { name: 'Nhiệt độ làm việc', value: nhiet },
  ...(tai ? [{ name: 'Tải hàn dính 4 bi', value: tai[0], method: tai[1] }] : []),
  ...(mau ? [{ name: 'Màu', value: mau }] : []),
];
const M = 'https://www.mobil.com/en/lubricants/for-businesses/';

export const MO_NHIET: MoNhiet[] = [
  { khoa: 'xhp-222', ten: 'Mobilgrease XHP 222', hang: 'Mobil', nlgi: '2', nhom: 0, demo: true,
    goi: [['Xô 16 kg', 16, 2400000, 2900000], ['Phuy 180 kg', 180, 26000000, 29000000]],
    tds: `${M}heavy-duty-lubricants/products/mobilgrease-xhp-222`, ban: 'Trang hãng, không ghi ngày',
    specs: s('Lithium complex', '220', '18,6', '280', ['290 °C', 'ASTM D2265'], 'Tới 140 °C (ký hiệu KP 2 N -20 theo DIN 51825)', ['315 kgf', 'ASTM D2596'], 'Xanh đậm') },
  { khoa: 'starplex-ep-2', ten: 'Caltex Starplex EP 2', hang: 'Caltex', nlgi: '2', nhom: 0, demo: true,
    goi: [['Xô 16 kg', 16, 2300000, 2700000]],
    tds: 'https://cglapps.chevron.com/msdspds/PDSDetailPage.aspx?docDataId=868383&docFormat=PDF', ban: 'PDS của Chevron',
    specs: s('Lithium complex', '220', '', '272', ['262 °C', 'IP 396'], '-30 °C đến 140 °C (bơm mỡ tập trung: ngắn hạn tới 180 °C)', ['315 kgf', 'ASTM D2596']).filter((x) => x.name !== 'Độ nhớt dầu gốc ở 100 °C') },
  { khoa: 'polyrex-em', ten: 'Mobil Polyrex EM', hang: 'Mobil', nlgi: '2', nhom: 1, demo: true,
    goi: [['Xô 16 kg', 16, 5700000, 5950000]],
    tds: `${M}industrial/lubricants/product-series/mobil-polyrex-em-series`, ban: 'Trang hãng, không ghi ngày',
    specs: s('Polyurea', '115', '12,2', '285', ['260 °C', 'ASTM D2265'], 'Tới 160 °C (ký hiệu K 2 P -20 theo DIN 51825)', undefined, 'Xanh dương') },
  { khoa: 'lghp-2', ten: 'SKF LGHP 2', hang: 'SKF', nlgi: '2, 3', nhom: 1, demo: true,
    goi: [['Lon 1 kg', 1, 850000, 950000], ['Xô 18 kg', 18, 14500000, 15500000]],
    tds: 'https://www.skf.com/mm/0901d19680063607?failover=true', ban: 'SKF Group 2025',
    specs: s('Polyurea (di-urea)', '96', '10,5', '245–275', ['Trên 240 °C', 'ISO 2176'], '-40 °C đến 150 °C', undefined, 'Xanh dương') },
  { khoa: 'lghb-2', ten: 'SKF LGHB 2', hang: 'SKF', nlgi: '2', nhom: 1, demo: true,
    goi: [['Xô 18 kg', 18, 12000000, 13500000]],
    tds: 'https://www.skf.com/ph/products/lubrication-management/lubricants/high-load-high-temperature-high-viscosity', ban: 'Trang hãng, không ghi ngày',
    specs: s('Canxi sulfonat phức', '425', '28', '265–295', ['300 °C', 'ISO 2176'], '-20 °C đến 150 °C', ['Tối thiểu 4.000 N', 'DIN 51350/4'], 'Nâu') },
  { khoa: 'shc-100', ten: 'Mobilith SHC 100', hang: 'Mobil', nlgi: '2', nhom: 1, demo: true,
    goi: [['Xô 16 kg', 16, 9800000, 10900000]],
    tds: `${M}industrial/lubricants/product-series/mobilith-shc-series`, ban: 'Trang hãng, không ghi ngày',
    specs: s('Lithium complex, dầu gốc tổng hợp', '100', '16,3', '280', ['265 °C', 'ASTM D2265'], '-40 °C đến 150 °C', ['250 kgf', 'ASTM D2596'], 'Đỏ') },
  { khoa: 'shc-220', ten: 'Mobilith SHC 220', hang: 'Mobil', nlgi: '2', nhom: 1, demo: true,
    goi: [['Xô 16 kg', 16, 9200000, 9900000]],
    tds: `${M}industrial/lubricants/product-series/mobilith-shc-series`, ban: 'Trang hãng, không ghi ngày',
    specs: s('Lithium complex, dầu gốc tổng hợp', '220', '30,3', '280', ['265 °C', 'ASTM D2265'], '-40 °C đến 150 °C', ['250 kgf', 'ASTM D2596'], 'Đỏ') },
  { khoa: 's3-t100-2', ten: 'Shell Gadus S3 T100 2', hang: 'Shell', nlgi: '2', nhom: 1, demo: true,
    goi: [['Xô 18 kg', 18, 5400000, 6000000]],
    tds: 'https://www.shell.iq/content/dam/shell/assets/business/oman-marketing/documents/shell-gadus-s3-t100-2-tds.pdf', ban: 'TDS Shell',
    specs: s('Polyurea (diurea)', '100', '11', '265–295', ['250 °C', 'IP 396'], '-20 °C đến 160 °C', undefined, 'Nâu nhạt') },
  { khoa: 'lget-2', ten: 'SKF LGET 2', hang: 'SKF', nlgi: '2', nhom: 2, demo: true,
    goi: [['Lon 1 kg', 1, 9000000, 11000000]],
    tds: 'https://cdn.skfmediahub.skf.com/api/public/0901d196800628dc/pdf_preview_medium/0901d196800628dc_pdf_preview_medium.pdf', ban: 'SKF, 11/2022',
    specs: s('PTFE, dầu gốc flo tổng hợp', '400', '38', '', ['Trên 300 °C', 'ISO 2176'], '-40 °C đến 260 °C', ['Tối thiểu 8.000 N', 'DIN 51350/4'], 'Trắng') },
  { khoa: 'barrierta-l55-2', ten: 'Klüber BARRIERTA L 55/2', hang: 'Klüber', nlgi: '2', nhom: 2, demo: true,
    goi: [['Lon 1 kg', 1, 8000000, 10000000]],
    tds: 'https://www.ahrinternational.com/PDF_catalogues/Grease%20Specifications/Kluber/BARRIERTA_L_55_2-EN.pdf', ban: 'Tài liệu Klüber do AHR đăng lại',
    specs: s('PTFE, dầu gốc flo tổng hợp (PFPE)', '400', '40', '', ['Không đo được (mỡ không chảy)', 'ISO 2176'], '-40 °C đến 260 °C', ['Trên 8.000 N', 'DIN 51350/4'], 'Trắng') },
  { khoa: 'gpl-227', ten: 'Krytox GPL 227', hang: 'Chemours', nlgi: '2', nhom: 2, demo: true,
    goi: [['Hộp 0,5 kg', 0.5, 7000000, 8500000]],
    tds: 'https://www.krytox.com/fr/-/media/files/krytox/krytox-xp-1a7-gpl-107-207-227.pdf?rev=c5810bbc4fd94b228c7575a8bd76f30c', ban: 'Chemours 2017',
    specs: s('PTFE, dầu gốc flo tổng hợp', '450', '42', '', ['Hãng ghi NA', ''], '-30 °C đến 288 °C') },
];

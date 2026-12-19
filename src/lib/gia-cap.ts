// Khoảng giá chung của một cấp độ nhớt dầu thủy lực (68, 46), tính từ bảng giá công khai.
// Cùng cách tính với /bao-gia-dau-thuy-luc: bỏ dòng hết hàng; mã chưa có dòng 46 riêng thì lấy khoảng giá cấp 68 cùng dòng.
import { bangGiaTuJson } from './gia-json';
import { fmtKhoang, fmtNgay, fmtVnd } from './gia-tinh';
import { HET_HANG } from '../data/ton-kho-dau-thuy-luc';
import type { DongGiaCongKhai } from './gia';

const CO_46 = ['Castrol Hyspin AWS 68', 'X-One AW 68', 'ENEOS Super Hyrando 68', 'ENEOS Super Mulpus DX 68', 'EMI AW 68', 'VHP Spinax AW 68', 'AIO HM 68'];
const lit = (r: DongGiaCongKhai) => Number(r.quy_cach.match(/(\d+)\s*L/i)?.[1] ?? 0);

export function giaTheoCap(cap: '68' | '46') {
  const { rows, cauHinh } = bangGiaTuJson('dau-thuy-luc');
  const con = rows.filter((r) => r.thap && r.cao && !HET_HANG.has(`${r.trang}|${r.quy_cach}`));
  const r68 = con.filter((r) => r.cap === 'ISO VG 68');
  const ds: (DongGiaCongKhai & { muon?: boolean })[] = cap === '68' ? r68 : r68.filter((r) => CO_46.includes(r.ten)).map((r) => {
    const ten = r.ten.replace(/68$/, '46');
    return con.find((x) => x.ten === ten && x.quy_cach === r.quy_cach) ?? { ...r, ten, muon: true };
  });
  const tom = (loai: RegExp) => {
    const n = ds.filter((r) => loai.test(r.quy_cach));
    const min = (k: 'thap' | 'thap_don_vi') => Math.min(...n.map((r) => r[k]!));
    const max = (k: 'cao' | 'cao_don_vi') => Math.max(...n.map((r) => r[k]!));
    const l = [...new Set(n.map(lit))].sort((a, b) => a - b);
    return {
      soMa: new Set(n.map((r) => r.ten)).size,
      dungTich: l.length > 1 ? `${l[0]}–${l.at(-1)} L` : `${l[0]} L`,
      gia: `${fmtKhoang(min('thap'), max('cao'))} đ`,
      moiLit: `${fmtKhoang(min('thap_don_vi'), max('cao_don_vi'))} đ`,
      reNhat: n.reduce((a, b) => (b.thap_don_vi! < a.thap_don_vi! ? b : a)).ten,
    };
  };
  // Danh sách từng mã cho bảng "sẵn hàng" (user yêu cầu 19/12/2026): mỗi mã một dòng, phuy trước xô sau, xếp theo giá mỗi lít tăng dần.
  const danhSach = [...new Set(ds.map((r) => r.ten))].map((ten) => {
    const goi = ds.filter((r) => r.ten === ten).sort((a, b) => lit(b) - lit(a));
    return {
      ten, trang: goi[0].trang!, thapLit: Math.min(...goi.map((r) => r.thap_don_vi!)),
      goi: goi.map((r) => ({
        ten: r.quy_cach, loai: /^xô/i.test(r.quy_cach) ? 'Xô' : 'Phuy', muon: !!r.muon,
        gia: r.thap === r.cao ? `từ ${fmtVnd(r.thap)} đ` : `${fmtKhoang(r.thap, r.cao)} đ`,
      })),
    };
  }).sort((a, b) => a.thapLit - b.thapLit);
  return { danhSach, phuy: tom(/^phuy/i), xo: tom(/^xô/i), ngay: fmtNgay(cauHinh.ngay_ra_soat), vat: cauHinh.gom_vat ? 'đã gồm VAT' : 'chưa VAT' };
}

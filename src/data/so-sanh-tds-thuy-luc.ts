// Bảng so sánh TDS dầu thủy lực 68 trên hub /dau-thuy-luc (13/12/2026).
// Mọi con số chép từ TDS/PDS của hãng (cột nguon). "–" = TDS không ghi. Mã có trang sản phẩm thì `trang` = slug,
// cột "Các loại máy phù hợp" lấy từ applications của trang sản phẩm; mã kho không bán thì ghi `may` theo PDS của hãng.
export interface DongTds {
  ten: string;
  trang?: string;
  hang: string;
  chuan: string;
  nhot: string;
  vi: string;
  chopChay: string;
  dongDac: string;
  pheDuyet: string;
  kem: string;
  kho: 'co-san' | 'tam-het' | 'khong-ban';
  ghiKho?: string;
  nguon?: { nhan: string; url: string };
  may?: string;
  /** Cấp VG cả dòng sản phẩm (chỉ dùng cho mã kho không bán, để lọc). */
  capDong?: number[];
}

export const BANG_TDS_THUY_LUC: DongTds[] = [
  { ten: 'Castrol Hyspin AWS 68', trang: 'castrol-hyspin-aws-68', hang: 'Castrol', chuan: 'ISO 11158 HM, DIN 51524-2 HLP', nhot: '68', vi: '> 95', chopChay: '225', dongDac: '−21', pheDuyet: 'Parker Denison HF-0/HF-1/HF-2, Eaton', kem: 'Có', kho: 'co-san', nguon: { nhan: 'Castrol 01/2023', url: 'https://www.castrol.com/content/dam/castrol/country-sites-new/en_us/united-states/home/documents/product/castrol-hyspin-aws-range-pds.pdf' } },
  { ten: 'Castrol Hyspin HLP-Z 68', trang: 'castrol-hyspin-hlpz-68', hang: 'Castrol', chuan: 'DIN 51524-2 HLP, ISO 11158 HM', nhot: '68', vi: '93', chopChay: '245', dongDac: '−27', pheDuyet: '–', kem: 'Có', kho: 'co-san', nguon: { nhan: 'Castrol 06/2025', url: 'https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/7F11F8ABD67B12B8802584BB0056F949/$File/bpxe-bjaedc.pdf' } },
  { ten: 'ENEOS Super Hyrando 68', trang: 'eneos-super-hyrando-68', hang: 'ENEOS', chuan: 'DIN 51524-2, ISO HM', nhot: '69,5', vi: '104', chopChay: '258', dongDac: '−25', pheDuyet: '–', kem: 'Không công bố (bản SE không kẽm)', kho: 'co-san', nguon: { nhan: 'ENEOS 10/2015', url: 'https://www.eneos.com.vn/en/product/super-hyrando/' } },
  { ten: 'ENEOS Super Mulpus DX 68', trang: 'eneos-super-mulpus-dx', hang: 'ENEOS', chuan: '–', nhot: '68,2', vi: '103', chopChay: '252', dongDac: '−27,5', pheDuyet: '–', kem: '–', kho: 'co-san', nguon: { nhan: 'ENEOS 05/2024', url: 'https://www.eneos.co.jp/english/products/lubricants/pdf/ind-2506-2405e.pdf' } },
  { ten: 'Caltex Hydraulic Oil AW 68', trang: 'caltex-hydraulic-aw-68', hang: 'Caltex', chuan: '–', nhot: '65', vi: '95 (tối thiểu)', chopChay: '240', dongDac: '−21', pheDuyet: '–', kem: '–', kho: 'co-san', nguon: { nhan: 'Chevron châu Á – Thái Bình Dương', url: 'https://cglapps.chevron.com/sdspds/PDSDetailPage.aspx?docDataId=338972&docFormat=PDF' } },
  { ten: 'VHP Spinax AW Super 68', trang: 'vhp-spinax-aw', hang: 'VHP', chuan: 'ISO 11158 HM', nhot: '68', vi: '105', chopChay: '200', dongDac: '< −15', pheDuyet: '–', kem: '–', kho: 'co-san', nguon: { nhan: 'VHP 06/2023', url: 'https://hoadauvhp.com/spinaxawsuper-nid14.html' } },
  { ten: 'X-One AW 68', trang: 'x-one-aw-68', hang: 'X-One', chuan: '–', nhot: '75,1', vi: '147', chopChay: '242', dongDac: '−24', pheDuyet: '–', kem: 'Có (148 ppm)', kho: 'co-san', nguon: { nhan: 'X-One 12/10/2026', url: '/tai-lieu/tds/x-one-aw-68.pdf' } },
  { ten: 'AIO HM 68', trang: 'aio-hm-68', hang: 'AIO', chuan: 'HM', nhot: '67,8', vi: '100', chopChay: '233', dongDac: '−15', pheDuyet: '–', kem: '–', kho: 'co-san', nguon: { nhan: 'AIO 26/10/2026', url: '/tai-lieu/tds/aio-hm-68.pdf' } },
  { ten: 'Cosmo Hydro AW 68', trang: 'cosmo-hydro-aw-68', hang: 'Cosmo', chuan: 'ISO 11158 HM, DIN 51524-2 HLP', nhot: '68,66', vi: '103', chopChay: '250', dongDac: '−22,5', pheDuyet: 'Tương đương Denison HF-0/HF-1/HF-2, Eaton (theo Cosmo)', kem: '–', kho: 'tam-het', ghiKho: 'Tạm hết phuy 200 L', nguon: { nhan: 'Cosmo 08/2020', url: 'https://web.archive.org/web/20240229111434/https://www.cosmo-lube.co.jp/Portals/0/images/product/tech/tech3543100.pdf' } },
  { ten: 'EMI AW 68', trang: 'emi-aw-68', hang: 'EMI', chuan: '–', nhot: '–', vi: '–', chopChay: '–', dongDac: '–', pheDuyet: '–', kem: '–', kho: 'co-san' },
  { ten: 'EMER LAW 68', trang: 'emer-law-68', hang: 'EMER', chuan: '–', nhot: '–', vi: '–', chopChay: '–', dongDac: '–', pheDuyet: '–', kem: '–', kho: 'co-san' },
  { ten: 'APEX TL 68', trang: 'apex-tl-68', hang: 'Quốc Trung', chuan: '–', nhot: '–', vi: '–', chopChay: '–', dongDac: '–', pheDuyet: '–', kem: '–', kho: 'co-san' },
  { ten: 'Maxima 68', trang: 'maxima-68', hang: 'Maxima', chuan: '–', nhot: '–', vi: '–', chopChay: '–', dongDac: '–', pheDuyet: '–', kem: '–', kho: 'tam-het', ghiKho: 'Tạm hết hàng' },
  { ten: 'Shell Tellus S2 MX 68', hang: 'Shell', chuan: 'ISO 11158 HM, DIN 51524-2 HLP', nhot: '68', vi: '105', chopChay: '230', dongDac: '−24', pheDuyet: 'Parker Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth', kem: 'Có', kho: 'khong-ban', may: 'Hệ thủy lực công nghiệp và thiết bị di động (theo PDS)', capDong: [32, 46, 68], nguon: { nhan: 'Shell (bản Mỹ, nhà phân phối đăng lại)', url: 'https://industrialfluidsmfg.twinoils.com/Asset/Tellus%20S2%20MX%2068.pdf' } },
  { ten: 'Mobil DTE 26 Ultra', hang: 'Mobil', chuan: 'ISO 11158 HM, DIN 51524-2', nhot: '68,6', vi: '104', chopChay: '252', dongDac: '−30', pheDuyet: 'Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth', kem: 'Có', kho: 'khong-ban', may: 'Hệ thủy lực công nghiệp và thiết bị di động (theo PDS)', capDong: [32, 46, 68], nguon: { nhan: 'Mobil', url: 'https://www.mobil.com/en/sap/our-products/product-series/mobil-dte-20-ultra-series' } },
  { ten: 'TotalEnergies Azolla ZS 68', hang: 'TotalEnergies', chuan: 'ISO 11158 HM, DIN 51524-2 HLP', nhot: '68', vi: '110', chopChay: '260', dongDac: '−36', pheDuyet: 'Denison HF-0/HF-1/HF-2, Eaton, Bosch Rexroth', kem: '–', kho: 'khong-ban', may: 'Hệ thủy lực công nghiệp áp suất cao (theo PDS)', capDong: [32, 46, 68], nguon: { nhan: 'TotalEnergies 11/2024', url: 'https://totaloilnz.co.nz/technical-documents/4063.pdf' } },
  { ten: 'Caltex Rando HD 68', hang: 'Caltex', chuan: 'ISO 11158 HM, DIN 51524-2 HLP', nhot: '65', vi: '110', chopChay: '240', dongDac: '−30', pheDuyet: 'Parker Denison HF-0, Eaton Vickers, Bosch Rexroth', kem: '–', kho: 'khong-ban', may: 'Hệ thủy lực công nghiệp và thiết bị di động (theo PDS)', capDong: [32, 46, 68], nguon: { nhan: 'Chevron châu Á – Thái Bình Dương 10/2025', url: 'https://cglapps.chevron.com/sdspds/PDSDetailPage.aspx?docDataId=374108&docFormat=PDF' } },
];

/** Nhóm "mục đích sử dụng" cho bộ lọc, suy ra từ chữ trong cột "Các loại máy phù hợp". */
export const NHOM_MAY: { nhan: string; re: RegExp }[] = [
  { nhan: 'Máy ép nhựa', re: /ép (phun )?nhựa/i },
  { nhan: 'Máy ép, máy dập, máy chấn tôn', re: /máy ép(?! (phun )?nhựa)|dập|chấn|đột|cắt tôn|cắt thủy lực|đùn/i },
  { nhan: 'Máy công cụ', re: /máy công cụ/i },
  { nhan: 'Thiết bị di động, nâng hạ', re: /di động|nâng|thang máy/i },
  { nhan: 'Hệ thủy lực công nghiệp chung', re: /hệ thủy lực công nghiệp|máy công nghiệp|bơm cánh gạt/i },
];

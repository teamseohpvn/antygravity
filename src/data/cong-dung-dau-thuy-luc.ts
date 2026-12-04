// Cột "Máy nên dùng" ở bảng giá /bao-gia-dau-thuy-luc (04/12/2026, người dùng yêu cầu).
// Dòng cấp 68: rút gọn từ mục applications của trang sản phẩm tương ứng, không thêm máy ngoài trang đó.
// Dòng cấp 46: theo phần chọn độ nhớt của web (máy xúc, xe nâng, tải trung bình); Mulpus DX 46 theo trang sản phẩm.
// Khóa là tên mã trong bảng giá.
const MAY_46 = 'Máy xúc, xe nâng, máy dập tải trung bình';

export const CONG_DUNG: Record<string, string> = {
  'ENEOS Super Hyrando 68': 'Máy ép nhựa, máy dập, máy chấn tôn, máy công cụ NC',
  'Castrol Hyspin AWS 68': 'Máy ép nhựa, máy ép thủy lực, máy chấn tôn chạy 2–3 ca',
  'Maxima 68': 'Máy ép, máy công cụ có thùng dầu nhỏ',
  'AIO HM 68': 'Máy ép nhựa, máy đột, máy chấn trong xưởng',
  'EMER LAW 68': 'Xe nâng, bàn nâng, cầu nâng, máy ép',
  'X-One AW 68': 'Máy ép nhựa, máy dập, máy công trình, xe nâng',
  'EMI AW 68': 'Máy ép nhựa, máy dập, máy công trình, xe nâng',
  'APEX TL 68': 'Máy ép, máy đùn, máy cũ hay rò rỉ dầu',
  'Caltex Hydraulic Oil AW 68': 'Máy ép nhựa, máy công cụ, máy công trình',
  'Cosmo Hydro AW 68': 'Máy ép nhựa, thang máy thủy lực, máy xúc chạy nóng',
  'ENEOS Super Mulpus DX 68': 'Máy ép, máy dập tải vừa, hộp giảm tốc kín',
  'Castrol Hyspin HLP-Z 68': 'Máy công cụ, máy ép, máy dập, máy ép nhựa',
  'VHP Spinax AW 68': 'Máy ép, máy dập, máy chấn tôn, máy xúc, xe cẩu',
  'VHP Spinax AW Super 68': 'Máy ép, máy dập, máy chấn tôn chạy nhiều ca',
  'ENEOS Super Hyrando 46': MAY_46,
  'Castrol Hyspin AWS 46': MAY_46,
  'X-One AW 46': MAY_46,
  'EMI AW 46': MAY_46,
  'AIO HM 46': MAY_46,
  'VHP Spinax AW 46': MAY_46,
  'ENEOS Super Mulpus DX 46': 'Máy công cụ, ụ trục chính máy tiện, máy phay',
};

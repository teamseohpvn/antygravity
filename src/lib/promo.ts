// Đợt khuyến mại dầu thủy lực AW 68. Hết đợt thì sửa các giá trị dưới đây (giữ nguyên URL trang).
export const PROMO = {
  path: '/khuyen-mai-dau-thuy-luc-aw-68',
  label: 'tháng 12/2026',
  end: '2026-12-31',
  endText: '31/12/2026',
  // Giờ chốt đơn để giao trong ngày (thứ Hai đến thứ Sáu).
  sameDayCutoff: '16:00',
};

/** Còn trong đợt không. Phải gọi lúc dựng trang: trên Cloudflare Workers, new Date() ở cấp module luôn là 01/01/1970 nên ưu đãi hết hạn vẫn hiện. */
export const promoConHan = () => new Date() <= new Date(`${PROMO.end}T23:59:59+07:00`);

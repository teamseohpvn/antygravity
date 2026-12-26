// Bài báo, tạp chí viết về Dầu Công Nghiệp HP (HT VINA). Hiện ở trang chủ và trang giới thiệu qua BaoChi.astro.
// Thêm bài mới: thêm một mục vào danh sách, logo để ở public/images/bao-chi/ (cao 160px, .webp).
// tomTat chỉ tóm tắt đúng ý có trong bài, không viết "đánh giá", "vinh danh" nếu bài không nói vậy.

export interface BaiBao {
  bao: string;
  /** Tiêu đề nguyên văn trên trang báo. */
  tieuDe: string;
  tomTat: string;
  url: string;
  /** Ngày đăng, ISO. */
  ngay: string;
  logo: { src: string; width: number; height: number };
}

export const BAO_CHI: BaiBao[] = [
  {
    bao: 'Đời sống và Phát triển',
    tieuDe: 'Dầu Công Nghiệp HP: Địa chỉ cung cấp dầu thủy lực, mỡ bôi trơn công nghiệp uy tín tại miền Bắc',
    tomTat: 'Bài viết về cách làm thiên về kỹ thuật của Dầu Công Nghiệp HP: kỹ thuật viên xuống tận xưởng lấy mẫu, kiểm tra tình trạng dầu và đối chiếu thông số TDS trước khi khuyến nghị thay dầu.',
    url: 'https://www.doisongvaphattrien.vn/dau-cong-nghiep-hp-dia-chi-cung-cap-dau-thuy-luc-mo-boi-tron-cong-nghiep-uy-tin-tai-mien-bac-a48907.html',
    ngay: '2026-12-18',
    logo: { src: '/images/bao-chi/logo-doi-song-va-phat-trien.webp', width: 269, height: 160 },
  },
  {
    bao: 'Tạp chí Nông thôn và Phát triển',
    tieuDe: 'Dầu Công Nghiệp HP: Cung cấp dầu thủy lực, mỡ bôi trơn và dầu nhờn công nghiệp',
    tomTat: 'Bài giới thiệu các nhóm dầu thủy lực, mỡ bôi trơn, dầu động cơ, dầu bánh răng và dầu cắt gọt của HT VINA, cùng những điểm cần xem khi chọn độ nhớt của dầu và độ đặc của mỡ.',
    url: 'https://nongthonvaphattrien.vn/dau-cong-nghiep-hp-cung-cap-dau-thuy-luc-mo-boi-tron-va-dau-nhon-cong-nghiep-a59655.html',
    ngay: '2026-12-10',
    logo: { src: '/images/bao-chi/logo-nong-thon-va-phat-trien.webp', width: 436, height: 160 },
  },
];

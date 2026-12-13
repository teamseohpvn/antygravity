// Nhân sự hiển thị ở mục "Đội ngũ" trang Giới thiệu. Nguồn: du-lieu-noi-bo/nhân_sự.md (06/10/2026).
// Người kiểm duyệt kỹ thuật trang sản phẩm lấy từ đây (schema Person, dòng "Kiểm duyệt kỹ thuật").
import { ORG_ID, SITE_URL } from './site';

export interface NhanSu {
  /** true: cho Google lập chỉ mục trang /author/<id> và đưa vào sitemap. Không ghi là noindex. */
  congKhai?: boolean;
  id: string; // dùng làm anchor: /about#<id>
  name: string;
  role: string;
  /** Mô tả công việc, chuyên môn, hiển thị trên trang */
  desc: string;
  degree?: string;
  affiliation?: string;
  /** Năm bắt đầu làm chuyên môn, để tính số năm kinh nghiệm */
  since?: number;
  knowsAbout?: string[];
  /** Ảnh chân dung trong public/, ví dụ /images/nhan-su/tran-tuan-huynh.webp */
  photo?: string;
  /** Số điện thoại công việc, cho schema telephone (chỉ ghi khi người đó đồng ý công khai) */
  telephone?: string;
  /** Email công việc (hộp thư chung của vị trí) */
  email?: string;
  /** Hồ sơ công khai bên ngoài (LinkedIn...) cho schema sameAs */
  sameAs?: string[];
  /** Đoạn giới thiệu dài, hiển thị ở hồ sơ người kiểm duyệt */
  bio?: string[];
  /** Danh xưng học vị đặt trước tên, ví dụ "TS." */
  honorificPrefix?: string;
  /** Tên gọi ngắn trên dòng tác giả, ví dụ "TS. Lập" (schema vẫn dùng họ tên đầy đủ) */
  bylineName?: string;
  /** Trang của nơi công tác chính (để schema affiliation có url) */
  affiliationUrl?: string;
  /** Cộng tác viên bên ngoài: nơi công tác chính là affiliation, HT VINA chỉ là đơn vị cộng tác (không ghi worksFor HT VINA). */
  external?: boolean;
  /** Quá trình đào tạo, theo hồ sơ công khai */
  alumniOf?: { degree: string; field?: string; school: string; year?: number }[];
  /** Công bố khoa học tiêu biểu, theo hồ sơ công khai */
  publications?: { title: string; venue: string; year: number }[];
  /** Các bước làm việc riêng hiển thị trên trang hồ sơ (mặc định: quy trình kiểm duyệt thông số) */
  method?: string[];
  /** Chức danh ở nơi công tác chính, dùng trong dòng tác giả, ví dụ "Giảng viên chính, Khoa Cơ khí, ..." */
  position?: string;
  /** Bài báo trích lời người này (đã mở bài kiểm tra), schema subjectOf */
  press?: { title: string; publisher: string; date: string; url: string }[];
  /** Mô tả meta của trang hồ sơ (nhân viên HT VINA) */
  metaDescription?: string;
  /** Trang người này đứng tên viết hoặc duyệt, không tự suy ra được từ sản phẩm và bài viết */
  trangPhuTrach?: { ten: string; url: string; vai: string }[];
  /** Quá trình làm việc (mới nhất ở cuối), hiển thị mục "Kinh nghiệm làm việc" và schema hasOccupation. Chỉ ghi điều người đó xác nhận. */
  kinhNghiem?: { tu: number; den?: number; viTri: string; donVi: string; diaDiem?: string; linhVuc?: string }[];
  /** Chức danh chuyên môn thêm vào schema jobTitle và dòng dưới tên (role vẫn là chức danh chính) */
  chucDanhChuyenMon?: string;
  /** Kinh nghiệm thực tế: các bài toán đã xử lý, hiển thị mục "Kinh nghiệm thực tế" */
  thucTe?: string[];
  /** Tài liệu, tiêu chuẩn áp dụng khi kiểm duyệt (mã có trong tieu-chuan.ts thì tự gắn link) */
  tieuChuan?: { ma: string; moTa: string }[];
  /** Nguồn xác nhận thông tin hồ sơ (ghi chú nội bộ, không hiển thị) */
  verifiedFrom?: string;
}

export const NHAN_SU: NhanSu[] = [
  {
    id: 'nguyen-thiet-lap',
    name: 'Nguyễn Thiết Lập',
    honorificPrefix: 'TS.',
    bylineName: 'TS. Lập', // dòng "Duyệt nội dung" trên trang sản phẩm; schema vẫn ghi họ tên đầy đủ
    role: 'Cố vấn kỹ thuật sản phẩm dầu nhớt (cộng tác viên)',
    degree: 'Tiến sĩ',
    affiliation: 'University of Transport and Communications',
    affiliationUrl: 'https://www.utc.edu.vn/',
    external: true,
    sameAs: ['https://www.utc.edu.vn/doi-ngu-giang-vien/0652'],
    position: 'Giảng viên chính, Khoa Cơ khí, Trường Đại học Giao thông vận tải',
    verifiedFrom: 'Trang giảng viên UTC https://www.utc.edu.vn/doi-ngu-giang-vien/0652 (truy cập 12/10/2026); 2 bài báo trong press đã mở kiểm tra 12/10/2026',
    press: [
      { title: 'Xe bán tải được "cởi trói", người dùng mong gỡ tiếp những nút thắt còn lại', publisher: 'VietNamNet', date: '2026-07-07', url: 'https://vietnamnet.vn/xe-ban-tai-duoc-coi-troi-nguoi-dung-mong-go-tiep-nhung-nut-that-con-lai-2533313.html' },
      { title: 'Phát triển xe buýt xanh để cải thiện chất lượng môi trường', publisher: 'Báo Lao Động', date: '2025-01-17', url: 'https://laodong.vn/xa-hoi/phat-trien-xe-buyt-xanh-de-cai-thien-chat-luong-moi-truong-1451490.ldo' },
    ],
    desc: 'Giảng viên chính Bộ môn Kỹ thuật ô tô và An toàn giao thông, University of Transport and Communications. Cộng tác viên của HT VINA, biên soạn và duyệt nội dung kỹ thuật các trang sản phẩm dầu nhớt trên website.',
    bio: [
      'TS. Lập là người có chuyên môn giảng dạy về bộ môn cơ khí tại University of Transport and Communications.',
      'Các công bố của TS. Lập tập trung vào động cơ đốt trong, kết cấu và rung động ô tô, an toàn vận hành phương tiện. TS. Lập là đồng tác giả sách "Kỹ thuật động cơ đốt trong và xu hướng phát triển của động cơ" (NXB Xây dựng, 2020), "An toàn vận hành ô tô" (NXB Giao thông Vận tải, 2017), và có báo cáo về phân bố áp suất trong bơm và động cơ thủy lực bánh răng ăn khớp trong tại Hội nghị khoa học và công nghệ cơ khí động lực lần thứ XII (2019).',
      'Tại HT VINA, TS. Lập là cộng tác viên cố vấn kỹ thuật, biên soạn và duyệt nội dung các trang sản phẩm dầu nhớt: đối chiếu thông số với bảng TDS của hãng, rà soát khuyến cáo sử dụng theo loại động cơ, hộp số và hệ thủy lực. Thông tin học vị và nơi công tác ở trên được đối chiếu với hồ sơ giảng viên công khai trên website Trường Đại học Giao thông vận tải.',
    ],
    publications: [
      { title: 'Kỹ thuật động cơ đốt trong và xu hướng phát triển của động cơ (sách, đồng tác giả với Đỗ Tiến Dũng)', venue: 'NXB Xây dựng', year: 2020 },
      { title: 'Numerical analysis of effect of geometric parameters on hybrid pressure distribution in internal gear motor and pump (đồng tác giả)', venue: 'Hội nghị khoa học và công nghệ cơ khí động lực lần thứ XII', year: 2019 },
      { title: 'An toàn vận hành ô tô (sách, đồng tác giả với Nguyễn Văn Bang, Trần Văn Như)', venue: 'NXB Giao thông Vận tải', year: 2017 },
      { title: 'Công nghệ ô tô điện, Quyển 3: Khung gầm; Nguồn năng lượng; Hệ thống quản lý năng lượng và giao tiếp ô tô điện (sách, đồng tác giả)', venue: 'NXB Xây dựng', year: 2026 },
      { title: 'Tối ưu hóa kết cấu khung vỏ ô tô con theo rung ồn (đồng tác giả với Nguyễn Quang Cường)', venue: 'Tạp chí Cơ khí Việt Nam, số 328', year: 2025 },
    ],
    knowsAbout: ['Động cơ đốt trong', 'Động cơ diesel', 'Kỹ thuật ô tô', 'Thủy lực', 'Bơm và động cơ thủy lực bánh răng', 'Rung động và kết cấu ô tô', 'An toàn vận hành phương tiện'],
    method: [
      'Đối chiếu từng thông số trên trang với bảng thông số kỹ thuật (TDS) bản mới nhất của hãng.',
      'Kiểm tra phương pháp thử theo công bố của ASTM, ISO và TCVN tương đương.',
      'Rà soát khuyến cáo sử dụng theo loại thiết bị (động cơ, hộp số, hệ thủy lực), trường hợp không nên dùng và ngưỡng thay dầu.',
      'Ghi ngày cập nhật khi nội dung thay đổi thực chất.',
    ],
  },
  {
    id: 'vu-minh-toan',
    congKhai: true, // 03/12/2026: người dùng đồng ý công khai hồ sơ; ảnh vẫn noindex (public/_headers)
    name: 'Vũ Minh Toàn',
    // Theo hồ sơ LinkedIn công khai (19/10/2026): President, HT VINA; kỹ sư Công nghệ ô tô, Trường Đại học Công nghiệp Hà Nội, tốt nghiệp 2009 (anh/chị xác nhận 20/10/2026). Ảnh cắt từ du-lieu-noi-bo/bot2.jpg, bỏ logo nền.
    verifiedFrom: 'Anh/chị xác nhận 21/11/2026: vào Khoa Cơ khí Ô tô ĐH Công nghiệp Hà Nội năm 2005; 2009–2015 làm tại 玉鼎電機實業有限公司 (Dali District, Taichung, Taiwan), chế tạo thiết bị làm mát và điều nhiệt, phụ trách dầu làm mát, bôi trơn; 2015 thành lập HT VINA. Cùng ngày anh/chị đồng ý giữ toàn bộ gợi ý: ngành đã làm việc, các bài toán thực tế, tiêu chuẩn áp dụng, chức danh chuyên môn, khung kiểm duyệt trên hub mỡ.',
    role: 'Giám đốc',
    chucDanhChuyenMon: 'Chuyên viên kỹ thuật dầu mỡ bôi trơn công nghiệp',
    degree: 'Kỹ sư Công nghệ ô tô, Trường Đại học Công nghiệp Hà Nội',
    since: 2009,
    alumniOf: [{ degree: 'Kỹ sư', field: 'Công nghệ ô tô (Khoa Cơ khí Ô tô, học từ 2005)', school: 'Trường Đại học Công nghiệp Hà Nội', year: 2009 }],
    kinhNghiem: [
      { tu: 2009, den: 2015, viTri: 'Phụ trách dầu làm mát và dầu mỡ bôi trơn', donVi: 'Nhà máy 玉鼎電機實業有限公司', diaDiem: 'Dali District, Taichung, Taiwan', linhVuc: 'sản xuất, chế tạo thiết bị làm mát và điều nhiệt' },
      { tu: 2015, viTri: 'Người sáng lập, Giám đốc', donVi: 'Công ty Cổ phần Thương mại Dịch vụ HT VINA', linhVuc: 'cung cấp dầu nhớt, mỡ bôi trơn công nghiệp' },
    ],
    photo: '/images/nhan-su/vu-minh-toan.webp',
    sameAs: ['https://www.linkedin.com/in/v%C5%A9-minh-to%C3%A0n-htvina'],
    desc: 'Người sáng lập, điều hành Công ty Cổ phần Thương mại Dịch vụ HT VINA. Kỹ sư Công nghệ ô tô, phụ trách dầu làm mát và bôi trơn tại nhà máy chế tạo thiết bị làm mát ở Taiwan từ 2009 trước khi thành lập HT VINA; duyệt nội dung kỹ thuật mảng mỡ bôi trơn.',
    metaDescription: 'Vũ Minh Toàn, Giám đốc HT VINA, kỹ sư Công nghệ ô tô; từ 2009 phụ trách dầu làm mát, bôi trơn tại nhà máy thiết bị làm mát ở Taiwan; duyệt nội dung mỡ bôi trơn.',
    bio: [
      'Vũ Minh Toàn là người sáng lập và Giám đốc Công ty Cổ phần Thương mại Dịch vụ HT VINA, đơn vị đứng sau thương hiệu Dầu Công Nghiệp HP. Anh học Khoa Cơ khí Ô tô, Trường Đại học Công nghiệp Hà Nội từ năm 2005 và tốt nghiệp kỹ sư Công nghệ ô tô năm 2009.',
      'Từ năm 2009 đến năm 2015, anh Toàn làm việc tại nhà máy 玉鼎電機實業有限公司 (Dali District, Taichung, Taiwan), đơn vị sản xuất, chế tạo thiết bị làm mát và điều nhiệt. Tại đây anh phụ trách mảng dầu làm mát và dầu mỡ bôi trơn của nhà máy. Kinh nghiệm về bôi trơn của anh vì vậy có từ trước khi thành lập HT VINA.',
      'Năm 2015, anh Toàn thành lập HT VINA, nay bán hàng dưới thương hiệu Dầu Công Nghiệp HP. Từ đó đến nay anh làm việc trực tiếp với các nhà máy cơ khí, xi măng, khai khoáng, ép nhựa, dệt may ở miền Bắc về chọn và dùng dầu, mỡ bôi trơn. Tính từ năm 2009, anh có hơn 17 năm làm việc với dầu làm mát và dầu mỡ bôi trơn công nghiệp.',
      'Trên website, anh Toàn là người kiểm duyệt kỹ thuật các trang về mỡ bôi trơn và các trang liệt kê ở cuối hồ sơ này.',
    ],
    thucTe: [
      'Đo nhiệt độ vỏ ổ thực tế bằng súng đo nhiệt hồng ngoại để chọn loại mỡ và độ đặc NLGI phù hợp, thay vì chọn theo thói quen.',
      'Xử lý mỡ bị khô cứng, tách dầu hoặc cháy ổ bi do trộn lẫn mỡ khác chất làm đặc (lithium với canxi hoặc polyurea).',
      'Tính lượng mỡ bơm bổ sung và chu kỳ bơm theo mã vòng bi (kích thước ổ) và hệ số tốc độ n·dm.',
      'Chọn mỡ cho vòng bi, gối đỡ, máy nghiền làm việc ở nhiệt độ cao và môi trường bụi, ẩm.',
    ],
    tieuChuan: [
      { ma: 'TDS, MSDS của hãng', moTa: 'đọc và đối chiếu tài liệu kỹ thuật của Shell, ENEOS, Sinopec, VHP, Calix' },
      { ma: 'ASTM D217', moTa: 'độ xuyên kim, căn cứ phân độ đặc NLGI' },
      { ma: 'ASTM D566', moTa: 'điểm nhỏ giọt của mỡ (cùng IP 396)' },
      { ma: 'ASTM D2596', moTa: 'tải hàn dính bốn bi (4-ball weld load)' },
      { ma: 'Khuyến nghị bôi trơn của SKF', moTa: 'lượng mỡ và chu kỳ bôi trơn lại cho vòng bi' },
    ],
    method: [
      'Rà soát toàn bộ thông số kỹ thuật trên trang (độ đặc NLGI, điểm nhỏ giọt, độ nhớt dầu gốc, giới hạn nhiệt độ), kiểm chứng với bảng thông số kỹ thuật (TDS) gốc bản mới nhất của nhà sản xuất, ghi trong bảng nguồn của từng trang.',
      'Hiệu đính các quy tắc an toàn trước khi xuất bản, ví dụ quy tắc khoảng an toàn 20 °C: nhiệt độ làm việc hãng ghi trên TDS phải cao hơn nhiệt độ đo trên vỏ ổ ít nhất 20 °C.',
      'Rà soát khuyến cáo chọn dầu, mỡ theo điều kiện làm việc của máy và các trường hợp không nên dùng.',
      'Duyệt khoảng giá và trạng thái kho trước khi đăng; ghi ngày cập nhật khi nội dung thay đổi thực chất.',
    ],
    trangPhuTrach: [
      { ten: 'Mỡ bôi trơn công nghiệp', url: '/mo-boi-tron-cong-nghiep', vai: 'Duyệt nội dung' },
      { ten: 'Bảng giá dầu thủy lực', url: '/bao-gia-dau-thuy-luc', vai: 'Duyệt giá, duyệt nội dung' },
      { ten: 'Nhớt xe tải, dầu động cơ diesel (kèm bảng giá)', url: '/dau-dong-co-diesel', vai: 'Duyệt nội dung' },
      { ten: 'Báo giá mỡ bôi trơn', url: '/bao-gia-mo-boi-tron', vai: 'Duyệt giá, duyệt nội dung' },
      { ten: 'Dầu thủy lực: phân loại, chọn dầu, kiểm tra và thay dầu', url: '/dau-thuy-luc', vai: 'Viết bài' },
      { ten: 'Mỡ cho vòng bi động cơ điện', url: '/ho-tro-ky-thuat/mo-vong-bi-dong-co-dien', vai: 'Viết bài' },
      { ten: 'Trộn hai loại mỡ bôi trơn được không?', url: '/ho-tro-ky-thuat/tron-mo-boi-tron', vai: 'Viết bài' },
      { ten: 'Mỡ bôi trơn bị chảy, khô cứng, tách dầu', url: '/ho-tro-ky-thuat/mo-boi-tron-bi-chay-kho-tach-dau', vai: 'Viết bài' },
      { ten: 'Các loại bơm thủy lực', url: '/ho-tro-ky-thuat/cac-loai-bom-thuy-luc', vai: 'Viết bài' },
      { ten: 'Dầu máy nén khí (kèm bảng giá)', url: '/dau-may-nen-khi', vai: 'Duyệt nội dung' },
      { ten: 'Các loại máy nén khí phổ biến', url: '/ho-tro-ky-thuat/cac-loai-may-nen-khi', vai: 'Viết bài' },
      { ten: 'Dầu máy nén khí có tác dụng gì', url: '/ho-tro-ky-thuat/dau-may-nen-khi-co-tac-dung-gi', vai: 'Viết bài' },
    ],
    knowsAbout: [
      'Sửa chữa, bảo dưỡng hệ thống thủy lực',
      'Dầu làm mát và dầu mỡ bôi trơn cho nhà máy chế tạo thiết bị làm mát',
      'Mỡ bôi trơn công nghiệp',
      'Bôi trơn vòng bi, gối đỡ',
      'Độ đặc NLGI của mỡ bôi trơn',
      'Tiêu chuẩn thử mỡ ASTM D217, ASTM D566, ASTM D2596',
      'Thiết kế và bảo dưỡng hệ thống bôi trơn công nghiệp',
      'Sửa chữa, bảo dưỡng động cơ đốt trong',
      'Bảo trì thiết bị cơ khí',
      'Đàm phán hợp đồng',
      'Lãnh đạo doanh nghiệp',
    ],
  },
  {
    // Từ 12/10/2026 không đứng tên bài viết, trang sản phẩm (không có bio nên không có trang /author riêng).
    id: 'tran-tuan-huynh',
    name: 'Trần Tuấn Huỳnh',
    role: 'Chuyên viên tư vấn chất lượng',
    degree: 'Kỹ sư',
    affiliation: 'Petrovietnam Engineering Company (PV Engineering)',
    since: 2009,
    email: 'tvcl@daucongnghiephp.com.vn',
    photo: '/images/nhan-su/tran-tuan-huynh.webp',
    sameAs: ['https://vn.linkedin.com/in/thanhtuan1386'],
    desc: 'Phụ trách tư vấn chất lượng: tư vấn chọn dầu theo yêu cầu thiết bị và đánh giá chất lượng dầu đang sử dụng.',
    knowsAbout: ['Kỹ thuật dầu khí', 'Dầu nhớt công nghiệp', 'Dầu thủy lực', 'Kiểm tra chất lượng dầu bôi trơn'],
  },
  {
    id: 'nguyen-thi-hong',
    congKhai: true, // 03/12/2026: người dùng đồng ý công khai hồ sơ; ảnh vẫn noindex (public/_headers)
    name: 'Nguyễn Thị Hồng',
    // 01/12/2026: ảnh chân dung người dùng gửi (anh-goc/nhan_vien). Còn chờ trang cá nhân, số điện thoại:
    photo: '/images/nhan-su/nguyen-thi-hong.webp',
    // sameAs: ['<link trang cá nhân>'],
    // telephone: '<số điện thoại>',
    role: 'Quản lý bán hàng',
    desc: 'Phụ trách quản lý bán hàng, hóa đơn và các thủ tục liên quan.',
    metaDescription: 'Nguyễn Thị Hồng, Quản lý bán hàng HT VINA. Lập giá dầu nhớt, mỡ bôi trơn tại kho; phụ trách báo giá, hóa đơn và chứng từ bán hàng.',
    bio: [
      'Nguyễn Thị Hồng là Quản lý bán hàng của Công ty Cổ phần Thương mại Dịch vụ HT VINA (thương hiệu Dầu Công Nghiệp HP), phụ trách quản lý bán hàng, hóa đơn và các thủ tục liên quan.',
      'Với các trang báo giá, Nguyễn Thị Hồng lập giá từ giá bán tại kho, rồi chuyển Giám đốc Vũ Minh Toàn duyệt trước khi đăng.',
      'Trên website, Nguyễn Thị Hồng đứng tên người viết hoặc người lập giá các trang liệt kê ở cuối hồ sơ này.',
    ],
    method: [],
    trangPhuTrach: [
      { ten: 'Mỡ bôi trơn công nghiệp', url: '/mo-boi-tron-cong-nghiep', vai: 'Người viết' },
      { ten: 'Dầu máy nén khí (kèm bảng giá)', url: '/dau-may-nen-khi', vai: 'Người viết' },
      { ten: 'Bảng giá dầu thủy lực', url: '/bao-gia-dau-thuy-luc', vai: 'Người viết, lập giá' },
      { ten: 'Báo giá mỡ bôi trơn', url: '/bao-gia-mo-boi-tron', vai: 'Người viết, lập giá' },
      { ten: 'Nhớt xe tải, dầu động cơ diesel (kèm bảng giá)', url: '/dau-dong-co-diesel', vai: 'Người viết' },
    ],
    knowsAbout: ['Lập bảng giá mỡ bôi trơn, dầu thủy lực', 'Giá bán dầu nhớt công nghiệp', 'Báo giá và hợp đồng mua bán', 'Hóa đơn, chứng từ bán hàng'],
  },
  {
    id: 'pham-van-huu',
    name: 'Phạm Văn Hữu',
    role: 'Nhân viên kho vận',
    photo: '/images/nhan-su/pham-van-huu.webp', // 01/12/2026: ảnh người dùng gửi (anh-goc/nhan_vien)
    desc: 'Xuất hàng hóa tại kho và vận chuyển hàng hóa tới khách hàng.',
  },
  {
    // 01/12/2026: người dùng thêm nhân viên marketing. Chưa có bio nên không có trang /author riêng.
    id: 'tran-minh-viet',
    name: 'Trần Minh Việt',
    role: 'Nhân viên marketing',
    photo: '/images/nhan-su/tran-minh-viet.webp',
    desc: 'Phụ trách marketing của công ty.',
  },
];

/** Tác giả mặc định của trang sản phẩm, danh mục khi file không ghi tac_gia (12/10/2026: TS. Lập vừa biên soạn vừa duyệt). */
export const DEFAULT_PRODUCT_AUTHOR_ID = 'nguyen-thiet-lap';

/** Người kiểm duyệt mặc định cho trang sản phẩm khi file không ghi reviewed_by. */
export const DEFAULT_REVIEWER_ID = 'nguyen-thiet-lap';

/** Người có đoạn giới thiệu (bio) có trang hồ sơ tác giả riêng /author/<id>; người khác dùng anchor ở trang Giới thiệu. */
export const hasProfile = (p: NhanSu) => Boolean(p.bio);
export const personUrl = (p: NhanSu) => (hasProfile(p) ? `/author/${p.id}` : `/about#${p.id}`);
export const personId = (p: NhanSu) => (hasProfile(p) ? `${SITE_URL}/author/${p.id}#person` : `${SITE_URL}/about#${p.id}`);
/** Dòng chứng chỉ ngắn cạnh tên tác giả, ví dụ "Kỹ sư, 17 năm kinh nghiệm" */
export const credentialLine = (p: NhanSu) =>
  // "TS." trước tên đã nói học vị, không lặp lại "Tiến sĩ" ở đây
  [p.honorificPrefix && p.degree === 'Tiến sĩ' ? undefined : p.degree, p.since ? `${new Date().getFullYear() - p.since} năm kinh nghiệm` : undefined].filter(Boolean).join(', ');
/** Phần sau tên trong dòng tác giả: "giảng viên chính, Khoa Cơ khí, ..., cố vấn kỹ thuật ..." hoặc "Kỹ sư, 17 năm kinh nghiệm, ..." */
export const bylineTitle = (p: NhanSu) =>
  [p.position ? p.position.charAt(0).toLowerCase() + p.position.slice(1) : credentialLine(p), p.position ? p.role.toLowerCase() : p.role]
    .filter(Boolean)
    .join(', ');
export const yearsOf = (p: NhanSu) => (p.since ? new Date().getFullYear() - p.since : undefined);

/** Tra theo id hoặc họ tên (giá trị trường reviewed_by). */
export function timNhanSu(key?: string): NhanSu | undefined {
  if (!key) return undefined;
  const k = key.trim().toLowerCase();
  return NHAN_SU.find((p) => p.id === k || p.name.toLowerCase() === k);
}

export function personSchema(p: NhanSu) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId(p),
    name: p.name,
    jobTitle: p.chucDanhChuyenMon ? [p.role, p.chucDanhChuyenMon] : p.role,
    url: `${SITE_URL}${personUrl(p)}`,
    ...(p.honorificPrefix ? { honorificPrefix: p.honorificPrefix } : {}),
    // Cộng tác viên: nơi công tác chính là worksFor, HT VINA ghi ở affiliation. Nhân viên: worksFor HT VINA.
    ...(p.external && affiliationOrg(p)
      ? { worksFor: affiliationOrg(p), affiliation: { '@id': ORG_ID } }
      : { worksFor: { '@id': ORG_ID }, ...(affiliationOrg(p) ? { affiliation: affiliationOrg(p) } : {}) }),
    ...(p.photo ? { image: `${SITE_URL}${p.photo}` } : {}),
    ...(p.alumniOf ? { alumniOf: p.alumniOf.map((a) => ({ '@type': 'CollegeOrUniversity', name: a.school })) } : {}),
    ...(p.alumniOf
      ? { hasCredential: p.alumniOf.map((a) => ({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: [a.degree, a.field].filter(Boolean).join(' ') + (a.year ? ` (${a.year})` : ''), recognizedBy: { '@type': 'CollegeOrUniversity', name: a.school } })) }
      : p.degree
        ? { hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: p.degree } }
        : {}),
    ...(p.knowsAbout ? { knowsAbout: p.knowsAbout } : {}),
    ...(p.kinhNghiem
      ? { hasOccupation: p.kinhNghiem.map((k) => ({ '@type': 'Occupation', name: k.viTri, description: `${k.donVi}${k.diaDiem ? `, ${k.diaDiem}` : ''}${k.linhVuc ? `, ${k.linhVuc}` : ''}, ${k.tu}–${k.den ?? 'nay'}` })) }
      : {}),
    ...(p.sameAs ? { sameAs: p.sameAs } : {}),
    ...(p.email ? { email: p.email } : {}),
    ...(p.telephone ? { telephone: p.telephone } : {}),
    ...(p.publications
      ? { workExample: p.publications.map((x) => ({ '@type': 'CreativeWork', name: x.title, datePublished: String(x.year), description: x.venue })) }
      // 13/12/2026: người không có ấn phẩm khoa học thì workExample = các trang trên site do chính người đó viết (vai "Viết bài").
      : p.trangPhuTrach?.some((t) => /viết bài/i.test(t.vai))
        ? { workExample: p.trangPhuTrach.filter((t) => /viết bài/i.test(t.vai)).map((t) => ({ '@type': 'CreativeWork', name: t.ten, url: `${SITE_URL}${t.url}` })) }
        : {}),
    ...(p.press
      ? { subjectOf: p.press.map((a) => ({ '@type': 'NewsArticle', headline: a.title, url: a.url, datePublished: a.date, publisher: { '@type': 'Organization', name: a.publisher } })) }
      : {}),
    description: p.bio ? p.bio.join(' ') : p.desc,
  };
}

function affiliationOrg(p: NhanSu) {
  if (!p.affiliation) return undefined;
  return { '@type': p.external ? 'CollegeOrUniversity' : 'Organization', name: p.affiliation, ...(p.affiliationUrl ? { url: p.affiliationUrl } : {}) };
}

/** Tên kèm danh xưng, ví dụ "TS. Nguyễn Thiết Lập" */
export const displayName = (p: NhanSu) => (p.honorificPrefix ? `${p.honorificPrefix} ${p.name}` : p.name);
/** Tên trên dòng tác giả / duyệt nội dung: bylineName nếu có ("TS. Lập"), không thì họ tên */
export const bylineLabel = (p: NhanSu) => p.bylineName ?? displayName(p);

/** Nhãn cho link hồ sơ ngoài */
export const profileLabel = (u: string) =>
  u.includes('linkedin.com') ? 'LinkedIn' : u.includes('utc.edu.vn') ? 'Hồ sơ giảng viên, Trường ĐH Giao thông vận tải' : u.includes('orcid.org') ? 'ORCID' : new URL(u).hostname;

/** Tham chiếu gọn tới Person trong schema trang khác. */
export const personRef = (p: NhanSu) => ({ '@type': 'Person', '@id': personId(p), name: p.name, jobTitle: p.chucDanhChuyenMon ? [p.role, p.chucDanhChuyenMon] : p.role, url: `${SITE_URL}${personUrl(p)}` });

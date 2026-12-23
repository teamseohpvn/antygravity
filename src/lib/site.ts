// Thông tin doanh nghiệp và các hàm dùng chung cho SEO.
// Đổi domain chính thức bằng biến môi trường PUBLIC_SITE_URL khi build.

declare const __PUBLIC_IMAGES__: string[];
const PUBLIC_IMAGES = new Set<string>(typeof __PUBLIC_IMAGES__ === 'undefined' ? [] : __PUBLIC_IMAGES__);
const existsSync = (publicPath: string) => PUBLIC_IMAGES.has(publicPath.replace(/^public/, ''));

export const SITE_NAME = 'Dầu Công Nghiệp HP';

// Pháp nhân đứng sau thương hiệu. Hiển thị ở footer, trang liên hệ và schema (legalName, taxID).
export const LEGAL_NAME = 'Công ty Cổ phần Thương mại Dịch vụ HT VINA';
export const LEGAL_SHORT = 'HT VINA';
export const TAX_ID = '0801139564';
// Đăng ký kinh doanh (chủ doanh nghiệp cung cấp 11/11/2026). Ngày theo ISO để dùng cho schema foundingDate.
export const DKKD = {
  noiCap: 'Phòng Đăng ký kinh doanh, Sở Tài chính TP Hải Phòng',
  lanDau: '2015-05-22',
  thayDoi: { lan: 2, ngay: '2025-08-13' },
};

export const BUSINESS = {
  name: SITE_NAME,
  phone: '0901511313',
  phoneDisplay: '0901 511 313',
  zaloUrl: 'https://zalo.me/0901511313',
  // Hộp thư chung (13/10/2026), nhận qua Cloudflare Email Routing.
  email: 'lienhe@daucongnghiephp.com.vn',
  // Fanpage "Dầu Nhớt Công Nghiệp | Hai Duong" (13/10/2026).
  facebookUrl: 'https://www.facebook.com/Minh7OAN',
  streetAddress: '108 Đường Thanh Bình',
  locality: 'P. Lê Thanh Nghị',
  region: 'TP Hải Phòng',
  // postalCode: bỏ mã 6 số cũ (180000). Tra mã 5 số mới trên VNPost rồi thêm lại.
  country: 'VN',
  logo: '/images/logo-ht-vina-512.png',
  // Ảnh thật kho 108 Thanh Bình (phuy ENEOS, Castrol), thay ảnh AI cũ 22/11/2026. Dùng cho og:image và schema.
  image: '/images/og-kho-ht-vina.jpg',
  // Hồ sơ Google Business Profile chính (đã xác minh, kiểm tra 03/10/2026).
  gbpUrl: 'https://www.google.com/maps?cid=7563996296023599602',
};

// Biểu tượng mạng xã hội ở footer (04/12/2026). about.me dùng link hồ sơ công khai, không dùng link /edit.
export const MANG_XA_HOI = [
  { ten: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61597352784013', track: 'click_facebook', icon: 'facebook' },
  { ten: 'YouTube', href: 'https://www.youtube.com/@dauthuyluc68', track: 'click_youtube', icon: 'youtube' },
  { ten: 'Pinterest', href: 'https://www.pinterest.com/daucongnghiephp', track: 'click_pinterest', icon: 'pinterest' },
  { ten: 'about.me', href: 'https://about.me/daucongnghiephp', track: 'click_aboutme', icon: 'aboutme' },
  { ten: 'Email', href: `mailto:${BUSINESS.email}`, track: 'click_email', icon: 'email' },
] as const;

// Các kho có sẵn hàng để giao, ngoài kho 108 Thanh Bình (chủ doanh nghiệp cung cấp 01/11/2026, chốt danh sách 02/11/2026). Tên xã, phường theo địa giới từ 01/07/2025.
// Kho Như Quỳnh ở trong thôn, không có số nhà và tên đường nên không điền streetAddress.
export const KHO_GIAO_HANG: { id: string; name: string; addressText: string; streetAddress?: string; locality: string; region: string }[] = [
  { id: 'kho-kien-an', name: 'Kho Kiến An', addressText: '145 Quán Trữ, P. Kiến An, TP Hải Phòng', streetAddress: '145 Quán Trữ', locality: 'P. Kiến An', region: 'TP Hải Phòng' },
  { id: 'kho-nhu-quynh', name: 'Kho Như Quỳnh', addressText: 'Xã Như Quỳnh, tỉnh Hưng Yên (TT Như Quỳnh cũ)', locality: 'Xã Như Quỳnh', region: 'Hưng Yên' },
];

// Giờ làm việc (người dùng chốt 06/11/2026): T2–T6 8:00–11:30 và 13:30–17:30, T7 8:00–11:30, Chủ nhật nghỉ.
// Thay giờ cũ 8:00–17:00 / T7 8:00–15:00. Khi đổi giờ: sửa ở đây và trên hồ sơ Google Business Profile cho khớp.
export const GIO_LAM_VIEC = [
  { ngay: 'Thứ Hai – Thứ Sáu', gio: '8:00 – 11:30 và 13:30 – 17:30' },
  { ngay: 'Thứ Bảy', gio: '8:00 – 11:30' },
  { ngay: 'Chủ nhật', gio: 'Nghỉ' },
];
export const GIO_LAM_VIEC_TEXT = GIO_LAM_VIEC.map((g) => `${g.ngay}: ${g.gio}`).join(' · ');
const T2_T6 = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export const GIO_LAM_VIEC_SCHEMA = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: T2_T6, opens: '08:00', closes: '11:30' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: T2_T6, opens: '13:30', closes: '17:30' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '11:30' },
];

export const ADDRESS_TEXT = `${BUSINESS.streetAddress}, ${BUSINESS.locality}, ${BUSINESS.region}`;
// Kho nằm ở TP Hải Dương cũ (sáp nhập vào TP Hải Phòng từ 01/07/2025). Dùng ở lần nhắc địa bàn đầu tiên.
export const AREA_TEXT = 'TP Hải Phòng (Hải Dương cũ)';
export const ADDRESS_FULL = `${ADDRESS_TEXT} (TP Hải Dương cũ)`;
// Bản đồ nhúng Google Maps theo địa chỉ chữ (không cần API key). Kiểm tra 14/10/2026: Google ghim tại 20.9326, 106.3022,
// đúng khu Thanh Bình, P. Lê Thanh Nghị. Không dùng tọa độ trong du-lieu-noi-bo/map.html (ghim nhầm vào P. Lê Chân, HP cũ).
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS_TEXT)}&z=16&output=embed`;
// KCN gần kho trước, xa kho sau.
// KCN giao trong ngày theo từng kho, người dùng duyệt 04/11/2026.
export const KCN_THEO_KHO: { kho: string; kcn: string[] }[] = [
  { kho: 'Kho chính (Hải Dương cũ)', kcn: ['Đại An', 'Nam Sách', 'Phúc Điền', 'Tân Trường', 'Lai Vu'] },
  { kho: 'Kho Kiến An', kcn: ['Nomura', 'Tràng Duệ'] },
  { kho: 'Kho Như Quỳnh', kcn: ['Phố Nối'] },
];
export const KCN_NEAR = KCN_THEO_KHO.flatMap((k) => k.kcn);
export const KCN_FAR = ['Đình Vũ', 'VSIP', 'Quế Võ'];
/** Google Analytics 4 (du-lieu-noi-bo/script_anylytics_google.md). Đổi bằng biến PUBLIC_GA4_ID khi build. */
export const GA4_ID: string = import.meta.env.PUBLIC_GA4_ID || 'G-DSZVP9WS37';
/** Google Ads (dạng AW-123456789). Đổi bằng biến PUBLIC_GADS_ID khi build. */
export const GADS_ID: string = import.meta.env.PUBLIC_GADS_ID || 'AW-18482196096';
/** Hành động chuyển đổi Google Ads (tạo 15/10/2026), gửi khi bấm Gọi, Zalo hoặc gửi form báo giá thành công. */
export const GADS_CONVERSION: string = import.meta.env.PUBLIC_GADS_CONVERSION || 'AW-18482196096/npjkCKmF250dEIDd_-xE';
/** Sự kiện data-track được tính là chuyển đổi Google Ads. */
export const GADS_CONVERSION_EVENTS = ['click_tel', 'click_zalo', 'generate_lead'];
/** Khóa localStorage lưu lựa chọn cookie: "granted" | "denied". Đổi tên khóa nếu muốn hỏi lại mọi người (v2 từ 13/10/2026: thêm cookie Google Ads). */
export const CONSENT_KEY = 'hp-cookie-consent-v2';
/** Các trang chính sách, hiện ở chân trang. */
export const POLICY_LINKS = [
  { href: '/chinh-sach-giao-hang', label: 'Chính sách giao hàng' },
  { href: '/chinh-sach-thanh-toan', label: 'Chính sách thanh toán' },
  { href: '/chinh-sach-doi-tra', label: 'Chính sách đổi trả' },
  { href: '/privacy-policy', label: 'Chính sách bảo mật', rel: 'privacy-policy' },
  { href: '/terms-of-service', label: 'Điều khoản sử dụng', rel: 'terms-of-service' },
  { href: '/tuy-chon-cookie', label: 'Tùy chọn cookie' },
  { href: '/quy-trinh-bien-tap', label: 'Quy trình biên soạn nội dung' },
];
export const BRANDS = ['Shell', 'Castrol', 'Mobil', 'TotalEnergies', 'ENEOS', 'EMI', 'VHP', 'XONE'];

// Domain chính thức. Bản preview *.workers.dev cũng có canonical trỏ về domain thật, nên Google chỉ index domain chính.
const FALLBACK_SITE = 'https://daucongnghiephp.com.vn';

/** Domain chính thức, không có dấu "/" ở cuối. */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || FALLBACK_SITE).replace(/\/+$/, '');

/**
 * Công bố cho Google index từ 06/10/2026: mặc định mọi trang "index, follow".
 * Muốn chặn lại (bảo trì, staging riêng) thì build với PUBLIC_INDEXABLE=false.
 */
export const INDEXABLE = import.meta.env.PUBLIC_INDEXABLE !== 'false';

/**
 * Chuẩn hoá đường dẫn: bỏ đuôi ".html", "/index" và "/" cuối (trừ trang chủ).
 * Cần thiết vì build.format 'file' khiến Astro.url.pathname có dạng "/dau-thuy-luc.html".
 */
export function normalizePath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

/** URL tuyệt đối trên domain chính thức. */
export function absUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL + normalizePath(pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`);
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absUrl(item.href),
    })),
  };
}

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  // Hai khối riêng: Organization (pháp nhân) và WholesaleStore (kho/cửa hàng). Một số công cụ không đọc
  // @type dạng mảng nên không gộp ["WholesaleStore", "Organization"].
  const telephone = '+84' + BUSINESS.phone.replace(/^0/, '');
  const address = {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.locality,
    addressRegion: BUSINESS.region,
    addressCountry: BUSINESS.country,
  };
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': ORG_ID,
      name: BUSINESS.name,
      alternateName: [LEGAL_SHORT, 'Dầu Công Nghiệp HP – HT VINA', 'daucongnghiephp.com.vn'],
      brand: { '@type': 'Brand', name: SITE_NAME, logo: absUrl(BUSINESS.logo) },
      description: `${SITE_NAME} là thương hiệu phân phối dầu nhớt, mỡ bôi trơn công nghiệp của ${LEGAL_NAME}, kho tại TP Hải Phòng (Hải Dương cũ).`,
      legalName: LEGAL_NAME,
      taxID: TAX_ID,
      foundingDate: DKKD.lanDau,
      url: SITE_URL + '/',
      logo: absUrl(BUSINESS.logo),
      image: absUrl(BUSINESS.image),
      telephone,
      email: BUSINESS.email,
      address,
      // Kho giao hàng là Place, không phải cửa hàng riêng: chưa có hồ sơ Google Business và giờ đón khách riêng.
      location: [
        { '@id': `${SITE_URL}/#store` },
        ...KHO_GIAO_HANG.map((k) => ({
          '@type': 'Place',
          '@id': `${SITE_URL}/#${k.id}`,
          name: `${BUSINESS.name} – ${k.name}`,
          address: {
            '@type': 'PostalAddress',
            ...(k.streetAddress ? { streetAddress: k.streetAddress } : {}),
            addressLocality: k.locality,
            addressRegion: k.region,
            addressCountry: BUSINESS.country,
          },
        })),
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone,
        email: BUSINESS.email,
        areaServed: 'VN',
        availableLanguage: 'vi',
        url: absUrl('/contact'),
      },
      // Hồ sơ mạng xã hội cùng tên thương hiệu (04/12/2026) để Google nối thực thể Dầu Công Nghiệp HP.
      sameAs: [BUSINESS.gbpUrl, BUSINESS.facebookUrl, ...MANG_XA_HOI.filter((m) => m.href.startsWith('http')).map((m) => m.href)],
      publishingPrinciples: absUrl('/quy-trinh-bien-tap'),
      knowsAbout: ['Dầu thủy lực', 'Dầu bánh răng', 'Mỡ bôi trơn công nghiệp', 'Dầu máy nén khí', 'Dầu truyền nhiệt'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WholesaleStore',
      '@id': `${SITE_URL}/#store`,
      name: `${BUSINESS.name} – Kho Hải Phòng (Hải Dương cũ)`,
      parentOrganization: { '@id': ORG_ID },
      url: SITE_URL + '/',
      image: absUrl(BUSINESS.image),
      telephone,
      address,
      areaServed: ['Hải Phòng', 'Bắc Ninh', 'Hưng Yên', 'Quảng Ninh', 'Hà Nội'].map((name) => ({ '@type': 'AdministrativeArea', name })),
      // Giờ làm việc người dùng chốt 06/11/2026 (xem GIO_LAM_VIEC). Hồ sơ Google phải để cùng giờ.
      openingHoursSpecification: GIO_LAM_VIEC_SCHEMA,
      email: BUSINESS.email,
      hasMap: BUSINESS.gbpUrl,
      sameAs: [BUSINESS.gbpUrl, BUSINESS.facebookUrl],
      // TODO: thêm geo (tọa độ ghim Google Maps), Zalo OA vào sameAs khi có. Không điền giá trị đoán.
    },
  ];
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: [LEGAL_SHORT, 'daucongnghiephp.com.vn'],
    url: SITE_URL + '/',
    inLanguage: 'vi-VN',
    publisher: { '@id': ORG_ID },
  };
}

/**
 * Ảnh trong public/ có tồn tại không (chạy lúc build). Dùng để bỏ qua ảnh danh mục chưa tạo
 * thay vì hiện ảnh vỡ.
 */
export function publicImageExists(src?: string): src is string {
  if (!src || /^https?:\/\//.test(src)) return Boolean(src);
  return existsSync(`public${src}`);
}

/** srcset 600w/1200w cho ảnh .webp do scripts/optimize-images.mjs tạo ra. */
export function webpSrcset(src: string): string | undefined {
  const small = src.replace(/\.webp$/, '-600.webp');
  if (small === src || !existsSync(`public${small}`)) return undefined;
  return `${small} 600w, ${src} 1200w`;
}

export interface ImageWithAlt {
  src: string;
  alt: string;
}

/**
 * Danh sách ảnh sản phẩm dạng {src, alt}, ảnh chính đứng đầu.
 * Hỗ trợ cả dạng cũ (image: "...", images: ["..."]); ảnh thiếu alt thì dùng tên sản phẩm.
 * Ảnh chưa upload bị bỏ qua; nếu chưa có ảnh nào thì dùng tạm ảnh danh mục.
 */
export function productImages(d: {
  title: string;
  category?: string;
  categoryName?: string;
  image?: string;
  images?: (string | ImageWithAlt)[];
}): ImageWithAlt[] {
  const list = d.images?.length ? d.images : d.image ? [d.image] : [];
  const found = list
    .map((img) => (typeof img === 'string' ? { src: img, alt: d.title } : img))
    .filter((img) => publicImageExists(img.src));
  if (found.length || !d.category) return found;
  const fallback = `/images/danh-muc/${d.category}.webp`;
  // Ảnh danh mục dùng tạm: alt vẫn là tên sản phẩm, không lặp tên danh mục (tránh nhiều ảnh cùng alt "Mỡ Bôi Trơn Công Nghiệp").
  return publicImageExists(fallback) ? [{ src: fallback, alt: d.title }] : [];
}

/** Tên quy cách để hiển thị, chấp nhận cả dạng chuỗi và dạng {name, weight, sku}. */
export function packagingLabel(p: string | { name: string; weight?: string }): string {
  return typeof p === 'string' ? p : p.weight ? `${p.name} (${p.weight})` : p.name;
}

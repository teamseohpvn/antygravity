// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { contentPages } from './src/lib/active-pages.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import headingIdNgan from './src/lib/heading-id-ngan.mjs';
import bangMarkdown from './src/lib/bang-markdown.mjs';
import { themNofollow } from './src/lib/link-ngoai.mjs';

// Domain chính thức: đặt PUBLIC_SITE_URL khi build production (https://daucongnghiephp.com.vn).
const SITE = (process.env.PUBLIC_SITE_URL || 'https://daucongnghiephp.com.vn').replace(/\/+$/, '');

// <lastmod> trong sitemap = ngày cập nhật (hoặc ngày đăng) ghi trong frontmatter, trùng với ngày hiện trên trang
// và dateModified trong schema. Trang không có ngày thì bỏ <lastmod>, không dùng ngày build.
// Trang tĩnh trong src/pages (chính sách...) lấy ngày từ prop updated="YYYY-MM-DD".
const STATIC_LASTMOD = readdirSync('src/pages', { recursive: true })
  .map(String)
  .filter((f) => f.endsWith('.astro') && !f.includes('['))
  .map((f) => [f, readFileSync(path.join('src/pages', f), 'utf8').match(/\bupdated="(\d{4}-\d{2}-\d{2})"/)?.[1]])
  .filter(([, d]) => d)
  .map(([f, d]) => [`${SITE}/${f.replace(/\.astro$/, '').replace(/\/?index$/, '')}`, d]);
// Trang báo giá render phía server: ngày mới nhất trong ngày sửa nội dung, ngày đợt tin và ngày rà giá, trùng dateModified trên trang.
const BAO_GIA_LASTMOD = [
  ...[...readFileSync('src/pages/bao-gia-dau-thuy-luc.astro', 'utf8').matchAll(/(?:NGAY_SUA_NOI_DUNG = |capNhatLuc: )'(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]),
  JSON.parse(readFileSync('src/data/gia-cong-khai.json', 'utf8')).cau_hinh?.ngay_ra_soat,
].filter(Boolean).sort().at(-1);
// Trang báo giá mỡ (prerender): ngày sửa nội dung hoặc ngày rà giá, trùng dateModified trên trang.
const BAO_GIA_MO_LASTMOD = [
  readFileSync('src/pages/bao-gia-mo-boi-tron.astro', 'utf8').match(/NGAY_SUA_NOI_DUNG = '(\d{4}-\d{2}-\d{2})'/)?.[1],
  JSON.parse(readFileSync('src/data/gia-cong-khai.json', 'utf8')).cau_hinh?.ngay_ra_soat,
].filter(Boolean).sort().at(-1);
const LASTMOD = new Map([
  ...STATIC_LASTMOD,
  [`${SITE}/bao-gia-dau-thuy-luc`, BAO_GIA_LASTMOD],
  [`${SITE}/bao-gia-mo-boi-tron`, BAO_GIA_MO_LASTMOD],
  ...contentPages().filter((p) => p.updated || p.date).map((p) => [SITE + p.path, p.updated || p.date]),
]);

// Danh sách ảnh trong public/images, đọc lúc build (prerender chạy trong workerd, không dùng được node:fs).
// Dùng để bỏ qua ảnh danh mục chưa tạo và sinh srcset (xem src/lib/site.ts).
const PUBLIC_IMAGES = readdirSync('public/images', { recursive: true })
  .map((f) => '/images/' + String(f).replaceAll('\\', '/'))
  .filter((f) => /\.(webp|avif|jpe?g|png|svg)$/.test(f));

// <image:image> trong sitemap: ảnh khai báo trong frontmatter và có file thật. Không thêm bản -600, không lặp ảnh.
const PUBLIC_IMAGE_SET = new Set(PUBLIC_IMAGES);
const SITEMAP_IMAGES = new Map(
  contentPages().map((p) => {
    const seen = new Set();
    const imgs = p.images
      .filter((i) => PUBLIC_IMAGE_SET.has(i.src) && !seen.has(i.src) && seen.add(i.src))
      .map((i) => ({ url: SITE + i.src, ...(i.alt ? { caption: i.alt } : {}) }));
    return [SITE + p.path, imgs];
  }),
);
// Ảnh báo giá văn bản (ảnh đại diện) của 2 trang báo giá: đọc IMAGE và IMAGE_ALT ngay trong file trang.
for (const trang of ['bao-gia-dau-thuy-luc', 'bao-gia-mo-boi-tron']) {
  const src = readFileSync(`src/pages/${trang}.astro`, 'utf8');
  const anh = src.match(/^const IMAGE = '([^']+)'/m)?.[1];
  const alt = src.match(/^const IMAGE_ALT = '([^']+)'/m)?.[1];
  if (anh && PUBLIC_IMAGE_SET.has(anh)) SITEMAP_IMAGES.set(`${SITE}/${trang}`, [{ url: SITE + anh, ...(alt ? { caption: alt } : {}) }]);
}

// Ảnh giữ nguyên tên khi thay ảnh mới, trình duyệt lại cache /images/* 7 ngày (public/_headers),
// nên khách cũ vẫn thấy ảnh cũ. Sau khi build, gắn ?v=<mã nội dung> vào mọi đường dẫn /images/...
// trong HTML: ảnh đổi nội dung thì URL đổi, trình duyệt tải ảnh mới ngay.
function imageCacheBust() {
  let clientDir;
  return {
    name: 'image-cache-bust',
    hooks: {
      'astro:config:done': ({ config }) => { clientDir = fileURLToPath(config.build.client); },
      'astro:build:done': () => {
        const hashes = new Map();
        const version = (img) => {
          if (!hashes.has(img)) {
            try {
              hashes.set(img, createHash('md5').update(readFileSync(path.join('public', img))).digest('hex').slice(0, 8));
            } catch {
              hashes.set(img, null);
            }
          }
          return hashes.get(img);
        };
        let files = 0;
        for (const f of readdirSync(clientDir, { recursive: true })) {
          if (!String(f).endsWith('.html')) continue;
          const file = path.join(clientDir, String(f));
          const html = readFileSync(file, 'utf8');
          const out = html.replace(/\/images\/[\w\-/.]+?\.(?:webp|avif|png|jpe?g|svg)(?![\w?])/g, (img) => {
            const v = version(img);
            return v ? `${img}?v=${v}` : img;
          });
          if (out !== html) { writeFileSync(file, out); files++; }
        }
        console.log(`[image-cache-bust] gắn ?v= cho ảnh trong ${files} trang`);
      },
    },
  };
}

// Link ra web khác: gắn rel="nofollow" vào HTML đã build (quy tắc và cách nhận link ngoài: src/lib/link-ngoai.mjs).
function nofollowLinkNgoai() {
  let clientDir;
  return {
    name: 'nofollow-link-ngoai',
    hooks: {
      'astro:config:done': ({ config }) => { clientDir = fileURLToPath(config.build.client); },
      'astro:build:done': () => {
        let files = 0;
        for (const f of readdirSync(clientDir, { recursive: true })) {
          if (!String(f).endsWith('.html')) continue;
          const file = path.join(clientDir, String(f));
          const html = readFileSync(file, 'utf8');
          const out = themNofollow(html);
          if (out !== html) { writeFileSync(file, out); files++; }
        }
        console.log(`[nofollow-link-ngoai] gắn nofollow cho link ngoài trong ${files} trang`);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  // Xuất /dau-thuy-luc.html thay vì /dau-thuy-luc/index.html để Cloudflare phục vụ
  // URL không có "/" cuối trực tiếp (trước đây bị redirect 307 sang URL có "/").
  // inlineStylesheets: CSS chỉ ~6 KB, nhúng thẳng vào HTML để bỏ file CSS chặn hiển thị (render-blocking).
  build: { format: 'file', inlineStylesheets: 'always' },
  // Site không dùng Astro sessions. Tắt để adapter không yêu cầu KV binding "SESSION"
  // (deploy từng lỗi khi wrangler cố tạo lại namespace "antygravity-session" đã tồn tại).
  session: false,
  vite: {
    // __BUILD_ID__: mã bản build, gắn vào trang bảng giá tĩnh trong KV để bỏ bản cũ sau mỗi lần deploy.
    // __PREVIEW_BUILD__: bản build cho nhánh khác main (link xem trước *.workers.dev của Workers Builds) → mọi trang gắn meta noindex.
    define: { __PUBLIC_IMAGES__: JSON.stringify(PUBLIC_IMAGES), __BUILD_ID__: JSON.stringify(Date.now().toString(36)), __PREVIEW_BUILD__: JSON.stringify(Boolean(process.env.WORKERS_CI_BRANCH) && process.env.WORKERS_CI_BRANCH !== 'main'), __BAN_CHINH__: JSON.stringify(process.env.WORKERS_CI_BRANCH === 'main') },
    // Giữ cú pháp @media (max-width: …) cũ: cú pháp mới (width<=…) không chạy trên iPhone iOS < 16.4
    // và công cụ kiểm tra SEO báo "không dùng media query".
    build: { cssTarget: ['chrome87', 'safari14', 'firefox78', 'edge88'] },
  },
  adapter: cloudflare(),
  integrations: [
    // Id ngắn cho tiêu đề: "## Tiêu đề {#id-ngan}" (docs/CAU-TRUC-NOI-DUNG.md mục 6.6).
    headingIdNgan(),
    // Bảng Markdown: khung cuộn + kiểu bảng trang báo giá mỡ + thẻ trên điện thoại (src/lib/bang-markdown.mjs).
    bangMarkdown(),
    sitemap({
      // Trang render phía server (giá đọc từ D1) không tự vào sitemap, phải khai báo tay.
      customPages: [`${SITE}/bao-gia-dau-thuy-luc`],
      filter: (page) => !page.includes('-test2') && !page.includes('-cong-nghiep-nhap') && !page.includes('/mo-chiu-nhiet-nhap') && !page.includes('/admin') && !page.includes('/bao-gia-thanh-cong') && !page.includes('/api/') && !page.includes('/quan-tri') && !page.includes('/xem-yeu-cau-bao-gia') && !/\/dau-thuy-luc-68\/?$/.test(page) && (!page.includes('/author/') || /\/author\/(vu-minh-toan|nguyen-thi-hong)\/?$/.test(page)),
      serialize(item) {
        const url = item.url.replace(/\/+$/, '');
        const lastmod = LASTMOD.get(url);
        const img = SITEMAP_IMAGES.get(url);
        return { ...item, ...(lastmod ? { lastmod } : {}), ...(img?.length ? { img } : {}) };
      },
    }),
    react(),
    imageCacheBust(),
    nofollowLinkNgoai(),
  ],
});

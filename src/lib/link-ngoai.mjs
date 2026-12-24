// Quy tắc link ra web khác (24/12/2026): mọi <a> trỏ sang tên miền khác đều có rel="nofollow".
// Link nội bộ (đường dẫn "/...", "#...", tel:, mailto:, daucongnghiephp.com.vn) giữ nguyên.
// Gắn tự động lên HTML cuối cùng, người viết không phải tự ghi rel trong bài:
// - trang dựng sẵn: integration nofollowLinkNgoai() trong astro.config.mjs (sau khi build);
// - trang giá render phía server: src/middleware.ts.
const TEN_MIEN = 'daucongnghiephp.com.vn';

/** true nếu href trỏ sang web khác. */
export function laLinkNgoai(href) {
  const url = href.trim().replaceAll('&amp;', '&');
  if (!/^(?:https?:)?\/\//i.test(url)) return false;
  try {
    const host = new URL(url, `https://${TEN_MIEN}`).hostname.toLowerCase();
    return host !== TEN_MIEN && !host.endsWith(`.${TEN_MIEN}`);
  } catch {
    return true;
  }
}

// Bỏ qua nguyên khối script/style/comment; thẻ <a> được phép chứa dấu ">" trong giá trị có nháy.
const MAU = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>|<a\s(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
const HREF = /\shref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/i;
const REL = /\srel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/i;

/** Thêm nofollow vào rel của mọi link ngoài; giữ các giá trị rel sẵn có (noopener, me...). */
export function themNofollow(html) {
  return html.replace(MAU, (the) => {
    if (!/^<a\s/i.test(the)) return the;
    const h = the.match(HREF);
    if (!h || !laLinkNgoai(h[1] ?? h[2] ?? h[3] ?? '')) return the;
    const r = the.match(REL);
    if (!r) return the.replace(/^<a/i, (a) => `${a} rel="nofollow"`);
    const giaTri = (r[1] ?? r[2] ?? r[3] ?? '').split(/\s+/).filter((t) => t && t.toLowerCase() !== 'dofollow');
    if (giaTri.some((t) => t.toLowerCase() === 'nofollow')) return the;
    return the.replace(REL, () => ` rel="${['nofollow', ...giaTri].join(' ')}"`);
  });
}

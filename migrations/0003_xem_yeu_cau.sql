-- Trang xem yêu cầu báo giá /xem-yeu-cau-bao-gia (src/lib/xem-yeu-cau-auth.ts).
-- Code tự tạo bảng ở lần truy cập đầu (IF NOT EXISTS).

-- Mỗi lần nhập sai mật khẩu: dùng để giới hạn 3 lần / 1 phút / IP.
CREATE TABLE IF NOT EXISTS xem_yc_dang_nhap (
  ip   TEXT NOT NULL,
  luc  INTEGER NOT NULL               -- Unix ms
);
CREATE INDEX IF NOT EXISTS idx_xem_yc_dang_nhap ON xem_yc_dang_nhap (ip, luc);

-- Phiên đăng nhập: chỉ lưu SHA-256 của token (cookie), không lưu token gốc.
CREATE TABLE IF NOT EXISTS xem_yc_phien (
  token_hash TEXT PRIMARY KEY,
  het_han    INTEGER NOT NULL         -- Unix ms
);

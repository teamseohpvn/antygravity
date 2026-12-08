-- Lưu mọi yêu cầu báo giá khách gửi từ form (src/pages/api/bao-gia.ts).
-- Code tự tạo bảng ở lần gửi đầu (IF NOT EXISTS); chạy tay cũng được:
--   npx wrangler d1 migrations apply gia-dau --remote
-- Xem dữ liệu: npx wrangler d1 execute gia-dau --remote --command "SELECT * FROM yeu_cau_bao_gia ORDER BY id DESC LIMIT 20"
-- Chính sách bảo mật: lưu tối đa 24 tháng kể từ lần liên hệ cuối.

CREATE TABLE IF NOT EXISTS yeu_cau_bao_gia (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  gui_luc     TEXT NOT NULL,                 -- ISO 8601 (UTC)
  ho_ten      TEXT NOT NULL,
  dien_thoai  TEXT NOT NULL,
  cong_ty     TEXT NOT NULL,
  mst         TEXT,
  giao_tai    TEXT,
  can_hang    TEXT,
  ghi_chu     TEXT,
  san_pham    TEXT NOT NULL,                 -- JSON: [{product, packaging, quantity}]
  trang_gui   TEXT,
  email_ok    INTEGER NOT NULL DEFAULT 0,    -- 1 = đã gửi email thông báo thành công
  trang_thai  TEXT NOT NULL DEFAULT 'moi'    -- moi / da-lien-he / da-bao-gia / chot-don / huy
);

CREATE INDEX IF NOT EXISTS idx_yeu_cau_bao_gia_gui_luc ON yeu_cau_bao_gia (gui_luc);

-- Số lượng có sẵn tại 3 kho, nhập ở /admin/kho (src/lib/ton-kho.ts). Code tự tạo bảng ở lần dùng đầu (IF NOT EXISTS).
CREATE TABLE IF NOT EXISTS ton_kho (
  khoa      TEXT PRIMARY KEY,             -- "tên trên bảng giá|quy cách", ví dụ "VHP Licas Grease No3|Xô 17 kg"
  hai_duong INTEGER NOT NULL CHECK (hai_duong >= 0),
  quan_tru  INTEGER NOT NULL CHECK (quan_tru >= 0),
  nhu_quynh INTEGER NOT NULL CHECK (nhu_quynh >= 0),
  cap_nhat  TEXT NOT NULL                 -- ISO UTC: lúc người kho nhập số hoặc xác nhận đã kiểm dòng này
);

-- Nhật ký mỗi lần đổi số.
CREATE TABLE IF NOT EXISTS lich_su_ton_kho (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  khoa TEXT NOT NULL,                     -- "*" = xác nhận đã kiểm cả kho
  cu   TEXT,                              -- "3/5/8"; NULL = lần nhập đầu
  moi  TEXT,
  luc  TEXT NOT NULL
);

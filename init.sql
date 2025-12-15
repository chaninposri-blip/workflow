
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT,
  role TEXT,
  unit TEXT
);
INSERT OR IGNORE INTO users(username,password,role,unit)
VALUES('Admin','adminlbrc','admin','ทั้งหมด');
CREATE TABLE IF NOT EXISTS cases(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  case_number TEXT,
  plaintiff TEXT,
  defendant TEXT,
  charge TEXT,
  hearing_date TEXT,
  intake_date TEXT DEFAULT (date('now')),
  current_unit TEXT DEFAULT 'งานรับฟ้อง'
);

-- Matches production leads table as of audit (CREATE IF NOT EXISTS for fresh local DBs).
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  locale TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  property_type TEXT NOT NULL,
  currently_rented TEXT NOT NULL,
  message TEXT,
  consent INTEGER NOT NULL
);

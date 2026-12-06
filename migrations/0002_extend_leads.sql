-- Extend existing leads table. Safe on remote (already has base columns) and after 0001 locally.
ALTER TABLE leads ADD COLUMN reference TEXT;
ALTER TABLE leads ADD COLUMN idempotency_key TEXT;
ALTER TABLE leads ADD COLUMN name TEXT;
ALTER TABLE leads ADD COLUMN postcode TEXT;
ALTER TABLE leads ADD COLUMN units INTEGER;
ALTER TABLE leads ADD COLUMN monthly_rent INTEGER;
ALTER TABLE leads ADD COLUMN consent_at TEXT;
ALTER TABLE leads ADD COLUMN consent_version TEXT;
ALTER TABLE leads ADD COLUMN user_agent TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_reference ON leads(reference);
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_idempotency_key ON leads(idempotency_key);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Status enum
CREATE TYPE proposal_status AS ENUM ('draft', 'sent', 'signed', 'paid');

-- Proposals table
CREATE TABLE proposals (
  id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id              UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title                TEXT NOT NULL,
  slug                 TEXT NOT NULL UNIQUE,
  client_name          TEXT NOT NULL,
  client_email         TEXT NOT NULL,
  status               proposal_status NOT NULL DEFAULT 'draft',
  content              JSONB NOT NULL DEFAULT '{}',
  total_amount_cents   INTEGER NOT NULL CHECK (total_amount_cents > 0),
  stripe_session_id    TEXT,
  signature_data_url   TEXT,
  signed_at            TIMESTAMPTZ,
  paid_at              TIMESTAMPTZ,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX proposals_slug_idx ON proposals(slug);
CREATE INDEX proposals_user_id_idx ON proposals(user_id);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER proposals_updated_at
  BEFORE UPDATE ON proposals
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;

-- Authenticated users: manage their own proposals
CREATE POLICY "Users can view own proposals"
  ON proposals FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own proposals"
  ON proposals FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own proposals"
  ON proposals FOR UPDATE
  USING (auth.uid() = user_id);

-- Anon/public: read-only access to sent/signed/paid proposals (for client page)
CREATE POLICY "Public can view sent proposals"
  ON proposals FOR SELECT
  USING (status IN ('sent', 'signed', 'paid'));

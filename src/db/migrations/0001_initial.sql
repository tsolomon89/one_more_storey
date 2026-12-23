-- One More Storey — Initial PostgreSQL / PGlite Schema (0001_initial)
-- Idempotent DDL safe for repeated migration checks.

CREATE TABLE IF NOT EXISTS families (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS family_settings (
  family_id TEXT PRIMARY KEY REFERENCES families(id) ON DELETE CASCADE,
  revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
  settings_json JSONB NOT NULL,
  updated_by TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS accounts (
  id TEXT PRIMARY KEY,
  family_id TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('parent', 'reader')),
  username TEXT NOT NULL,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  player_id TEXT NOT NULL,
  default_difficulty TEXT NOT NULL DEFAULT 'atLevel' CHECK (default_difficulty IN ('familiar', 'atLevel', 'challenging', 'ambitious')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS accounts_username_lower_uidx ON accounts (lower(username));
CREATE UNIQUE INDEX IF NOT EXISTS accounts_player_id_uidx ON accounts (player_id);
CREATE INDEX IF NOT EXISTS accounts_family_role_idx ON accounts (family_id, role);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS sessions_account_id_idx ON sessions (account_id);
CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS auth_rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
  reset_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS works (
  id TEXT PRIMARY KEY,
  family_id TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  canonical_title TEXT NOT NULL,
  author TEXT NOT NULL,
  author_key TEXT,
  series_name TEXT,
  series_key TEXT,
  series_order INTEGER,
  series_total_volumes INTEGER,
  cover_url TEXT,
  cover_source TEXT,
  word_count INTEGER CHECK (word_count IS NULL OR word_count >= 0),
  word_band_index INTEGER CHECK (word_band_index IS NULL OR word_band_index >= 0),
  is_confirmed_wordless BOOLEAN NOT NULL DEFAULT FALSE,
  word_source TEXT,
  word_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS works_family_idx ON works (family_id);
CREATE INDEX IF NOT EXISTS works_family_author_key_idx ON works (family_id, author_key);
CREATE INDEX IF NOT EXISTS works_family_series_key_idx ON works (family_id, series_key);

CREATE TABLE IF NOT EXISTS editions (
  id TEXT PRIMARY KEY,
  work_id TEXT NOT NULL REFERENCES works(id) ON DELETE CASCADE,
  format TEXT NOT NULL DEFAULT 'paper' CHECK (format IN ('paper', 'kindle')),
  isbn TEXT,
  provider TEXT NOT NULL CHECK (provider IN ('openlibrary', 'googlebooks', 'manual', 'fixture')),
  provider_id TEXT NOT NULL,
  page_count INTEGER CHECK (page_count IS NULL OR page_count >= 0),
  publisher TEXT,
  cover_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS editions_work_provider_uidx ON editions (work_id, provider, provider_id);
CREATE INDEX IF NOT EXISTS editions_isbn_idx ON editions (isbn);
CREATE INDEX IF NOT EXISTS editions_work_id_idx ON editions (work_id);

CREATE TABLE IF NOT EXISTS reader_works (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  work_id TEXT NOT NULL REFERENCES works(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'want_to_read' CHECK (status IN ('want_to_read', 'reading', 'finished')),
  difficulty TEXT NOT NULL DEFAULT 'atLevel' CHECK (difficulty IN ('familiar', 'atLevel', 'challenging', 'ambitious')),
  is_favourite BOOLEAN NOT NULL DEFAULT FALSE,
  active_attempt_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS reader_works_reader_work_uidx ON reader_works (reader_id, work_id);
CREATE INDEX IF NOT EXISTS reader_works_reader_status_idx ON reader_works (reader_id, status);

CREATE TABLE IF NOT EXISTS reading_attempts (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  work_id TEXT NOT NULL REFERENCES works(id) ON DELETE CASCADE,
  edition_id TEXT REFERENCES editions(id) ON DELETE SET NULL,
  format TEXT NOT NULL DEFAULT 'paper' CHECK (format IN ('paper', 'kindle')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed', 'cancelled')),
  current_page INTEGER CHECK (current_page IS NULL OR current_page >= 0),
  total_pages INTEGER CHECK (total_pages IS NULL OR total_pages >= 0),
  percent_read INTEGER CHECK (percent_read IS NULL OR (percent_read >= 0 AND percent_read <= 100)),
  ordinal_for_work INTEGER CHECK (ordinal_for_work IS NULL OR ordinal_for_work >= 1),
  completed_at TIMESTAMPTZ,
  pricing_status TEXT NOT NULL DEFAULT 'unpriced' CHECK (pricing_status IN ('unpriced', 'pending', 'settled')),
  difficulty_snapshot TEXT CHECK (difficulty_snapshot IS NULL OR difficulty_snapshot IN ('familiar', 'atLevel', 'challenging', 'ambitious')),
  settings_version_snapshot INTEGER,
  word_band_snapshot INTEGER,
  exact_word_count_snapshot INTEGER,
  points_awarded INTEGER CHECK (points_awarded IS NULL OR points_awarded >= 0),
  operation_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS reading_attempts_active_uidx
  ON reading_attempts (reader_id, work_id)
  WHERE status = 'active';

CREATE UNIQUE INDEX IF NOT EXISTS reading_attempts_completed_ordinal_uidx
  ON reading_attempts (reader_id, work_id, ordinal_for_work)
  WHERE status = 'completed';

CREATE INDEX IF NOT EXISTS reading_attempts_reader_completed_idx
  ON reading_attempts (reader_id, status, completed_at);

CREATE INDEX IF NOT EXISTS reading_attempts_work_pricing_idx
  ON reading_attempts (work_id, pricing_status);

CREATE TABLE IF NOT EXISTS point_ledger (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  delta_lifetime INTEGER NOT NULL CHECK (delta_lifetime >= 0),
  delta_available INTEGER NOT NULL,
  reason TEXT NOT NULL CHECK (reason IN ('book_finish', 'pending_settle', 'shop_purchase')),
  reference_id TEXT NOT NULL,
  operation_id TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS point_ledger_reader_operation_uidx
  ON point_ledger (reader_id, operation_id);

CREATE UNIQUE INDEX IF NOT EXISTS point_ledger_attempt_award_once_uidx
  ON point_ledger (reader_id, reference_id)
  WHERE reason IN ('book_finish', 'pending_settle');

CREATE INDEX IF NOT EXISTS point_ledger_reader_created_idx
  ON point_ledger (reader_id, created_at);

CREATE TABLE IF NOT EXISTS room_unlocks (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  milestone_ordinal INTEGER NOT NULL CHECK (milestone_ordinal >= 1 AND milestone_ordinal <= 15),
  threshold_points_snapshot INTEGER NOT NULL CHECK (threshold_points_snapshot >= 0),
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  room_id TEXT,
  claimed_at TIMESTAMPTZ
);

CREATE UNIQUE INDEX IF NOT EXISTS room_unlocks_reader_milestone_uidx
  ON room_unlocks (reader_id, milestone_ordinal);

CREATE UNIQUE INDEX IF NOT EXISTS room_unlocks_reader_room_uidx
  ON room_unlocks (reader_id, room_id)
  WHERE room_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS room_unlocks_reader_idx ON room_unlocks (reader_id);

CREATE TABLE IF NOT EXISTS owned_items (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  source TEXT NOT NULL CHECK (source IN ('starter', 'purchase', 'treasure')),
  purchase_ledger_id TEXT REFERENCES point_ledger(id) ON DELETE SET NULL,
  acquired_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS owned_items_reader_item_uidx ON owned_items (reader_id, item_id);
CREATE INDEX IF NOT EXISTS owned_items_reader_idx ON owned_items (reader_id);

CREATE TABLE IF NOT EXISTS room_layouts (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  room_id TEXT NOT NULL,
  equipped_json JSONB NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1 CHECK (revision >= 1),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS room_layouts_reader_room_uidx ON room_layouts (reader_id, room_id);

CREATE TABLE IF NOT EXISTS reader_treasures (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  treasure_id TEXT NOT NULL,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  displayed_room_id TEXT,
  displayed_slot_id TEXT
);

CREATE UNIQUE INDEX IF NOT EXISTS reader_treasures_reader_treasure_uidx
  ON reader_treasures (reader_id, treasure_id);

CREATE TABLE IF NOT EXISTS word_count_contributions (
  id TEXT PRIMARY KEY,
  reader_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  attempt_id TEXT NOT NULL REFERENCES reading_attempts(id) ON DELETE CASCADE,
  counted_words INTEGER NOT NULL CHECK (counted_words >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS word_count_contributions_attempt_uidx
  ON word_count_contributions (attempt_id);
CREATE INDEX IF NOT EXISTS word_count_contributions_reader_idx
  ON word_count_contributions (reader_id);

CREATE TABLE IF NOT EXISTS visit_policies (
  owner_id TEXT PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  secret_hash TEXT,
  access_version INTEGER NOT NULL DEFAULT 1 CHECK (access_version >= 1),
  share_finished_books BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS visit_grants (
  token_hash TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  owner_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  access_version INTEGER NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS visit_grants_owner_idx ON visit_grants (owner_id);
CREATE INDEX IF NOT EXISTS visit_grants_visitor_idx ON visit_grants (visitor_id);
CREATE INDEX IF NOT EXISTS visit_grants_expires_idx ON visit_grants (expires_at);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  family_id TEXT NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  actor_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id TEXT NOT NULL,
  details_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS audit_logs_family_created_idx ON audit_logs (family_id, created_at);

CREATE TABLE IF NOT EXISTS idempotency_records (
  reader_or_actor_id TEXT NOT NULL,
  operation_id TEXT NOT NULL,
  action TEXT NOT NULL,
  payload_hash TEXT NOT NULL,
  response_json JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT idempotency_records_pk PRIMARY KEY (reader_or_actor_id, operation_id)
);

-- Apple ID auth metadata & connected tracker sources

CREATE TABLE connected_data_sources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK (provider IN ('apple_health', 'apple_watch', 'google_fit', 'manual')),
  external_account_hint TEXT,
  connected_at TIMESTAMPTZ DEFAULT NOW(),
  last_sync_at TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  consent_granted BOOLEAN DEFAULT FALSE,
  metadata JSONB DEFAULT '{}',
  UNIQUE(user_id, provider)
);

CREATE TABLE apple_tracker_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  share_sleep BOOLEAN DEFAULT FALSE,
  share_steps BOOLEAN DEFAULT FALSE,
  share_heart_rate BOOLEAN DEFAULT FALSE,
  share_mindful_minutes BOOLEAN DEFAULT FALSE,
  share_activity_rings BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE apple_health_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  recorded_date DATE NOT NULL,
  sleep_hours DECIMAL(4,2),
  steps INTEGER,
  resting_heart_rate INTEGER,
  mindful_minutes INTEGER,
  move_calories INTEGER,
  source TEXT DEFAULT 'apple_health',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, recorded_date)
);

ALTER TABLE connected_data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE apple_tracker_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE apple_health_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own data sources"
  ON connected_data_sources FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own apple settings"
  ON apple_tracker_settings FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own health snapshots"
  ON apple_health_snapshots FOR ALL USING (auth.uid() = user_id);

CREATE INDEX idx_health_snapshots_user_date ON apple_health_snapshots(user_id, recorded_date DESC);

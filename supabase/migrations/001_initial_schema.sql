-- WAY Database Schema
-- Supabase-compatible PostgreSQL migration

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Custom types
CREATE TYPE user_role AS ENUM ('user', 'professional', 'admin');
CREATE TYPE language_code AS ENUM ('en', 'si');
CREATE TYPE support_style AS ENUM ('meditation', 'journaling', 'small_actions', 'learning', 'consultation', 'mixed');
CREATE TYPE safety_level AS ENUM ('none', 'elevated', 'crisis');
CREATE TYPE confidence_level AS ENUM ('emerging', 'building', 'clearer');
CREATE TYPE mind_compass_category AS ENUM (
  'emotional_load', 'rest_energy', 'focus', 'relationships',
  'habits', 'meaning', 'physical', 'self_awareness'
);
CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');

-- Profiles (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  preferred_name TEXT,
  language language_code DEFAULT 'en',
  support_style support_style DEFAULT 'mixed',
  onboarding_complete BOOLEAN DEFAULT FALSE,
  role user_role DEFAULT 'user',
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Consent records
CREATE TABLE consent_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  consent_type TEXT NOT NULL,
  granted BOOLEAN NOT NULL,
  version TEXT NOT NULL DEFAULT '1.0',
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily check-ins
CREATE TABLE daily_checkins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  emotions TEXT[] DEFAULT '{}',
  energy SMALLINT CHECK (energy BETWEEN 1 AND 10),
  stress SMALLINT CHECK (stress BETWEEN 1 AND 10),
  sleep_quality SMALLINT CHECK (sleep_quality BETWEEN 1 AND 10),
  connection_level SMALLINT CHECK (connection_level BETWEEN 1 AND 10),
  reflection TEXT,
  voice_note_url TEXT,
  need TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Emotion entries (granular tracking)
CREATE TABLE emotion_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  checkin_id UUID REFERENCES daily_checkins(id) ON DELETE CASCADE,
  emotion TEXT NOT NULL,
  intensity SMALLINT CHECK (intensity BETWEEN 1 AND 10),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Body sensations
CREATE TABLE body_sensations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  checkin_id UUID REFERENCES daily_checkins(id) ON DELETE CASCADE,
  sensation TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Journal
CREATE TABLE journal_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT,
  content TEXT NOT NULL,
  mood TEXT,
  is_private BOOLEAN DEFAULT TRUE,
  voice_note_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE journal_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entry_id UUID NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  UNIQUE(entry_id, tag)
);

-- Meditation content
CREATE TABLE meditation_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  title_si TEXT,
  duration_minutes SMALLINT NOT NULL,
  category TEXT NOT NULL,
  purpose TEXT,
  narrator TEXT,
  artwork_url TEXT,
  audio_url TEXT,
  transcript TEXT,
  language language_code DEFAULT 'en',
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE meditation_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  meditation_id UUID NOT NULL REFERENCES meditation_content(id),
  progress_percent SMALLINT DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  post_session_mood SMALLINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE user_favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  meditation_id UUID NOT NULL REFERENCES meditation_content(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, meditation_id)
);

-- Mind Compass
CREATE TABLE mind_compass_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category mind_compass_category NOT NULL,
  trend_data SMALLINT[] DEFAULT '{}',
  confidence confidence_level DEFAULT 'emerging',
  reflection TEXT,
  evidence TEXT[] DEFAULT '{}',
  micro_experiment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE insight_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  reflection TEXT NOT NULL,
  confidence confidence_level DEFAULT 'emerging',
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Professionals
CREATE TABLE professionals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  bio TEXT,
  city TEXT,
  online BOOLEAN DEFAULT TRUE,
  in_person BOOLEAN DEFAULT FALSE,
  languages language_code[] DEFAULT '{en}',
  specialties TEXT[] DEFAULT '{}',
  price_min INTEGER,
  price_max INTEGER,
  session_duration SMALLINT DEFAULT 50,
  verification_status verification_status DEFAULT 'pending',
  verified_at TIMESTAMPTZ,
  rating DECIMAL(2,1) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE professional_credentials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  professional_id UUID NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
  credential TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE
);

CREATE TABLE consultation_slots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  professional_id UUID NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  is_available BOOLEAN DEFAULT TRUE
);

CREATE TABLE consultation_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  professional_id UUID NOT NULL REFERENCES professionals(id),
  slot_id UUID REFERENCES consultation_slots(id),
  status TEXT DEFAULT 'pending',
  stripe_payment_intent_id TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Safety
CREATE TABLE safety_flags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  level safety_level NOT NULL,
  trigger_text TEXT,
  source TEXT DEFAULT 'ai_assessment',
  reviewed BOOLEAN DEFAULT FALSE,
  reviewed_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Audit logs (privacy actions)
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  action TEXT NOT NULL,
  resource_type TEXT,
  resource_id UUID,
  metadata JSONB DEFAULT '{}',
  ip_address INET,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_checkins_user_date ON daily_checkins(user_id, created_at DESC);
CREATE INDEX idx_journal_user_date ON journal_entries(user_id, created_at DESC);
CREATE INDEX idx_safety_flags_unreviewed ON safety_flags(reviewed) WHERE reviewed = FALSE;
CREATE INDEX idx_professionals_verified ON professionals(verification_status);
CREATE INDEX idx_bookings_user ON consultation_bookings(user_id);
CREATE INDEX idx_bookings_professional ON consultation_bookings(professional_id);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER journal_updated_at BEFORE UPDATE ON journal_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, preferred_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'preferred_name', 'Friend'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

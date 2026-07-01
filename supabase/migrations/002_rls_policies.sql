-- WAY Row Level Security Policies

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE emotion_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_sensations ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE meditation_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE meditation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE mind_compass_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE insight_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE professional_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultation_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultation_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper: check admin role
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Profiles: users read/update own; admins read all (no journal content)
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id OR is_admin());

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Consent records: own only
CREATE POLICY "Users manage own consent"
  ON consent_records FOR ALL USING (auth.uid() = user_id);

-- Daily check-ins: own only
CREATE POLICY "Users manage own checkins"
  ON daily_checkins FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own emotions"
  ON emotion_entries FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own sensations"
  ON body_sensations FOR ALL USING (auth.uid() = user_id);

-- Journal: strictly private — own only, NEVER admin
CREATE POLICY "Users manage own journal"
  ON journal_entries FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own journal tags"
  ON journal_tags FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM journal_entries
      WHERE journal_entries.id = journal_tags.entry_id
      AND journal_entries.user_id = auth.uid()
    )
  );

-- Meditation content: public read for published
CREATE POLICY "Anyone can read published meditations"
  ON meditation_content FOR SELECT USING (is_published = TRUE);

CREATE POLICY "Admins manage meditation content"
  ON meditation_content FOR ALL USING (is_admin());

CREATE POLICY "Users manage own sessions"
  ON meditation_sessions FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users manage own favorites"
  ON user_favorites FOR ALL USING (auth.uid() = user_id);

-- Mind Compass & Insights: own only
CREATE POLICY "Users view own compass"
  ON mind_compass_snapshots FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users view own insights"
  ON insight_cards FOR ALL USING (auth.uid() = user_id);

-- Professionals: public read for verified; professionals manage own
CREATE POLICY "Public can view verified professionals"
  ON professionals FOR SELECT
  USING (verification_status = 'verified' OR auth.uid() = user_id OR is_admin());

CREATE POLICY "Professionals update own profile"
  ON professionals FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins manage professionals"
  ON professionals FOR ALL USING (is_admin());

CREATE POLICY "Public read credentials of verified"
  ON professional_credentials FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM professionals
      WHERE professionals.id = professional_credentials.professional_id
      AND (professionals.verification_status = 'verified' OR is_admin())
    )
  );

CREATE POLICY "Public read available slots"
  ON consultation_slots FOR SELECT USING (is_available = TRUE);

CREATE POLICY "Professionals manage own slots"
  ON consultation_slots FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM professionals
      WHERE professionals.id = consultation_slots.professional_id
      AND professionals.user_id = auth.uid()
    )
  );

-- Bookings: users see own; professionals see assigned
CREATE POLICY "Users manage own bookings"
  ON consultation_bookings FOR SELECT
  USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM professionals
      WHERE professionals.id = consultation_bookings.professional_id
      AND professionals.user_id = auth.uid()
    )
    OR is_admin()
  );

CREATE POLICY "Users create own bookings"
  ON consultation_bookings FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Safety flags: users see own; admins review (metadata only, no journal)
CREATE POLICY "Users view own safety flags"
  ON safety_flags FOR SELECT USING (auth.uid() = user_id OR is_admin());

CREATE POLICY "System creates safety flags"
  ON safety_flags FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins update safety flags"
  ON safety_flags FOR UPDATE USING (is_admin());

-- Notifications: own only
CREATE POLICY "Users manage own notifications"
  ON notifications FOR ALL USING (auth.uid() = user_id);

-- Audit logs: users see own privacy actions; admins see all
CREATE POLICY "Users view own audit logs"
  ON audit_logs FOR SELECT USING (auth.uid() = user_id OR is_admin());

CREATE POLICY "System inserts audit logs"
  ON audit_logs FOR INSERT WITH CHECK (auth.uid() = user_id OR is_admin());

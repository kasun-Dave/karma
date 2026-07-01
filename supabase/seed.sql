-- WAY Seed Data
-- Run after migrations in a dev/staging environment

-- Meditation content
INSERT INTO meditation_content (id, title, title_si, duration_minutes, category, purpose, narrator, transcript, language) VALUES
  ('m1', 'Two-Minute Reset', 'මිනිත්තු දෙකක නැවත සැකසීම', 2, '2-minute reset', 'A brief pause to soften tension.', 'Priya S.', 'Find a comfortable position. Notice your breath...', 'en'),
  ('m2', 'Sleep Wind-Down', NULL, 15, 'Sleep wind-down', 'Gently release the day.', 'Anjali M.', 'As the day closes, let your body know it is safe to rest...', 'en'),
  ('m3', 'When Everything Feels Heavy', NULL, 10, 'Grief and emotional heaviness', 'Space to acknowledge weight.', 'Dr. Nimal F.', 'You do not need to solve everything today...', 'en'),
  ('m4', 'Focus and Clarity', NULL, 8, 'Focus and clarity', 'Settle scattered attention.', 'Kavi R.', 'Bring your attention to a single point...', 'en'),
  ('m5', 'Body Scan Relaxation', NULL, 12, 'Body relaxation', 'Release physical tension.', 'Priya S.', 'Starting at the top of your head...', 'en'),
  ('m6', 'Overwhelm Softening', NULL, 7, 'Anxiety and overwhelm', 'Create space when crowded.', 'Anjali M.', 'When everything feels too much...', 'en'),
  ('m7', 'Self-Compassion Pause', NULL, 5, 'Self-compassion', 'Offer yourself kindness.', 'Dr. Nimal F.', 'Place a hand on your heart...', 'en'),
  ('m8', 'සන්සුන් වීමට', NULL, 10, 'Sinhala meditation collection', 'Guided meditation in Sinhala.', 'Sunethra P.', 'ඔබේ හුස්ම සැලකිල්ලෙන් නරඹන්න...', 'si');

-- Professionals (no user_id — standalone profiles for demo)
INSERT INTO professionals (id, name, type, bio, city, online, in_person, languages, specialties, price_min, price_max, session_duration, verification_status, rating) VALUES
  ('p1', 'Dr. Anoma Perera', 'Psychologist', 'Stress, anxiety, and life transitions.', 'Colombo', TRUE, TRUE, '{en,si}', '{Stress,Anxiety,Life transitions}', 5000, 8000, 50, 'verified', 4.9),
  ('p2', 'Rajith Fernando', 'Counselor', 'Grief, relationship challenges.', 'Kandy', TRUE, TRUE, '{en,si}', '{Grief,Relationships}', 3500, 5000, 45, 'verified', 4.8),
  ('p3', 'Sunethra Bandara', 'Meditation Teacher', 'Guided meditation and mindfulness.', 'Online nationwide', TRUE, FALSE, '{en,si}', '{Meditation,Mindfulness,Sleep}', 2000, 3500, 60, 'verified', 4.9),
  ('p4', 'Dr. Kamal Silva', 'Therapist', 'Trauma-informed therapy.', 'Galle', TRUE, TRUE, '{en}', '{Trauma,Anxiety}', 4000, 7000, 50, 'verified', 4.7),
  ('p5', 'Nisha Wickramasinghe', 'Life Coach', 'Clarity, habits, direction.', 'Negombo', TRUE, FALSE, '{en,si}', '{Habits,Focus}', 3000, 5000, 45, 'pending', 4.5);

INSERT INTO professional_credentials (professional_id, credential, verified) VALUES
  ('p1', 'PhD Clinical Psychology', TRUE),
  ('p1', 'Sri Lanka Medical Council', TRUE),
  ('p2', 'MSc Counseling', TRUE),
  ('p3', 'Certified Mindfulness Instructor', TRUE);

-- Note: user-specific seed data (check-ins, journal, compass) should be
-- inserted per demo user after auth signup in development.

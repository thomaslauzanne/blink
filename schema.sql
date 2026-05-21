-- Blink Schema
-- Run this in your Supabase SQL editor

-- Users profiles
CREATE TABLE IF NOT EXISTS users_profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  username text,
  goal text,
  subjects text[],
  daily_scroll_time text,
  location_preference text
);

-- Activities
CREATE TABLE IF NOT EXISTS activities (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  type text NOT NULL,
  title text NOT NULL,
  duration_minutes int,
  intensity text,
  content jsonb,
  fun_fact text
);

-- Quiz questions
CREATE TABLE IF NOT EXISTS quiz_questions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  activity_id uuid REFERENCES activities(id) ON DELETE CASCADE,
  question text NOT NULL,
  options jsonb,
  correct_answer text NOT NULL,
  explanation text,
  fun_fact text,
  question_type text DEFAULT 'multiple_choice'
);

-- User sessions
CREATE TABLE IF NOT EXISTS user_sessions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE,
  activity_id uuid REFERENCES activities(id),
  score int DEFAULT 0,
  xp_earned int DEFAULT 0,
  completed_at timestamp DEFAULT now(),
  time_saved_minutes int DEFAULT 0
);

-- User streaks
CREATE TABLE IF NOT EXISTS user_streaks (
  user_id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  current_streak int DEFAULT 0,
  longest_streak int DEFAULT 0,
  last_session_date date,
  total_xp int DEFAULT 0
);

-- Row Level Security
ALTER TABLE users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own profile" ON users_profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own sessions" ON user_sessions FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own streaks" ON user_streaks FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Activities are public" ON activities FOR SELECT USING (true);
CREATE POLICY "Quiz questions are public" ON quiz_questions FOR SELECT USING (true);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Activity: Egyptian Gods quiz
INSERT INTO activities (id, type, title, duration_minutes, intensity, content, fun_fact)
VALUES (
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'quiz',
  'Egyptian Gods',
  5,
  'MID',
  '{"emoji": "🐪", "description": "Test your knowledge and discover powerful myths in just a few minutes."}',
  'Ancient Egypt had over 2,000 deities!'
) ON CONFLICT (id) DO NOTHING;

-- Activity: Quick Sketch
INSERT INTO activities (id, type, title, duration_minutes, intensity, content, fun_fact)
VALUES (
  'b2c3d4e5-f6a7-8901-bcde-f12345678901',
  'sketch',
  'Draw an Elephant',
  3,
  'LOW',
  '{"emoji": "🐘", "description": "Unleash your visual creativity with a simple continuous-line drawing."}',
  'Drawing boosts creativity and mindfulness.'
) ON CONFLICT (id) DO NOTHING;

-- Activity: Box Breathing meditation
INSERT INTO activities (id, type, title, duration_minutes, intensity, content, fun_fact)
VALUES (
  'c3d4e5f6-a7b8-9012-cdef-123456789012',
  'meditation',
  'Box Breathing',
  1,
  'LOW',
  '{"emoji": "🌬️", "description": "60 seconds of focused breathing to reset your neural pathways."}',
  'Box breathing is used by Navy SEALs to stay calm under pressure.'
) ON CONFLICT (id) DO NOTHING;

-- Quiz questions for Egyptian Gods
INSERT INTO quiz_questions (activity_id, question, options, correct_answer, explanation, fun_fact, question_type) VALUES
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Who is the god of the afterlife?',
  '["Anubis","Ra","Horus","Osiris"]',
  'Anubis',
  'Anubis was the jackal-headed god who guided souls to the afterlife and judged the dead.',
  'Ancient Egyptians believed Anubis weighed your heart to judge your soul.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Which god has the head of a falcon?',
  '["Seth","Horus","Thoth","Osiris"]',
  'Horus',
  'Horus was the sky god depicted with the head of a falcon, associated with the living pharaoh.',
  'The Eye of Horus was used as a symbol of protection and healing.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Who is the Egyptian god of the sun?',
  '["Osiris","Isis","Ra","Seth"]',
  'Ra',
  'Ra was the sun god and one of the most important deities in ancient Egyptian religion.',
  'Ra was believed to travel across the sky by day and through the underworld by night.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Which goddess is known for magic and motherhood?',
  '["Hathor","Isis","Nephthys","Bastet"]',
  'Isis',
  'Isis was one of the most worshipped goddesses, known for her magical powers and role as mother of Horus.',
  'Isis was so beloved that her cult spread throughout the Roman Empire.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Which god has the head of an ibis?',
  '["Anubis","Horus","Thoth","Seth"]',
  'Thoth',
  'Thoth was the god of writing, wisdom, and knowledge, depicted with the head of an ibis.',
  'Thoth was said to have invented writing and was the scribe of the gods.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'What symbol represents eternal life in ancient Egypt?',
  '["Scarab","Ankh","Djed","Eye of Ra"]',
  'Ankh',
  'The Ankh is an ancient Egyptian symbol that represents life and immortality.',
  'The Ankh is one of the earliest and most popular motifs in Egyptian art.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Which goddess was associated with cats?',
  '["Isis","Nephthys","Hathor","Bastet"]',
  'Bastet',
  'Bastet was the goddess of home, fertility, and cats. Cats were sacred in ancient Egypt.',
  'Killing a cat in ancient Egypt, even accidentally, was punishable by death.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Who killed Osiris and scattered his body?',
  '["Ra","Horus","Seth","Thoth"]',
  'Seth',
  'Seth, the god of chaos and storms, killed his brother Osiris out of jealousy and lust for power.',
  'Isis reassembled Osiris'' body and resurrected him to conceive Horus.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'What is the Egyptian underworld called?',
  '["Olympus","Valhalla","Duat","Hades"]',
  'Duat',
  'The Duat was the Egyptian realm of the dead where Ra passed each night and where souls were judged.',
  'The Book of the Dead was a guide to help Egyptians navigate the Duat.',
  'multiple_choice'
),
(
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  'Ra traveled across the sky in a boat?',
  '["True","False"]',
  'True',
  'Egyptians believed Ra sailed across the sky in a solar barque (boat) during the day.',
  'At night, Egyptians believed Ra traveled through the underworld to rise again.',
  'true_false'
);

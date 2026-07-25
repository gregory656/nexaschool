-- Student mobile sessions need a direct auth user link, like teachers already have.
ALTER TABLE students
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_students_user_id ON students(user_id);

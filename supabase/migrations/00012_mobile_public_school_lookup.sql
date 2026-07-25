-- Allow the mobile app to find a school before the user signs in.
-- The app still requires auth for student, teacher, parent, reports, and timetable data.
DROP POLICY IF EXISTS "Public can lookup mobile schools" ON schools;

CREATE POLICY "Public can lookup mobile schools" ON schools
  FOR SELECT
  USING (
    is_setup_complete = TRUE
    AND mobile_username IS NOT NULL
  );

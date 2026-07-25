import { useQuery } from '@tanstack/react-query';

import { cleanSchoolUsername } from '@/src/lib/format';
import { supabase } from '@/src/lib/supabase';

export type ReportCard = {
  id: string;
  student_id?: string;
  exam_id?: string | null;
  term?: string | null;
  year?: number | string | null;
  total_marks?: number | null;
  mean_score?: number | null;
  mean_grade?: string | null;
  position?: number | null;
  class_size?: number | null;
  report_version?: string | null;
  verification_code?: string | null;
  closing_date?: string | null;
  opening_date?: string | null;
  upcoming_events?: string | null;
  prediction?: string | null;
  class_teacher_remarks?: string | null;
  principal_remarks?: string | null;
  multi_exam_payload?: {
    exams?: string[];
    rows?: Record<string, string | number | null>[];
  } | null;
  created_at?: string;
};

export type TimetableEntry = {
  id: string;
  day_of_week?: string | null;
  start_time?: string | null;
  end_time?: string | null;
  subject_id?: string | null;
  teacher_id?: string | null;
  class_id?: string | null;
  stream_id?: string | null;
  label?: string | null;
  type?: string | null;
  is_break?: boolean | null;
  is_double_lesson?: boolean | null;
  duration_periods?: number | null;
  subjects?: { name?: string | null } | null;
  teachers?: { first_name?: string | null; last_name?: string | null; name?: string | null } | null;
  classes?: { name?: string | null } | null;
};

async function throwIfError<T>({ data, error }: { data: T; error: unknown }) {
  if (error) throw error;
  return data;
}

export function useSchoolLookup(username: string) {
  const clean = cleanSchoolUsername(username);
  return useQuery({
    queryKey: ['school', clean],
    enabled: clean.length > 1,
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('schools')
          .select('*')
          .in('mobile_username', [clean, `@${clean}`])
          .eq('is_setup_complete', true)
          .limit(1)
          .maybeSingle(),
      ),
  });
}

export function useLatestSchool(schoolId?: string) {
  return useQuery({
    queryKey: ['school-profile', schoolId],
    enabled: Boolean(schoolId),
    queryFn: async () => throwIfError(await supabase.from('schools').select('*').eq('id', schoolId).maybeSingle()),
  });
}

export function useStudentByAdmission(schoolId?: string, admissionNumber?: string) {
  return useQuery({
    queryKey: ['student-claim', schoolId, admissionNumber],
    enabled: Boolean(schoolId && admissionNumber),
    queryFn: async () =>
      throwIfError(
        await supabase.from('students').select('*, classes(name)').eq('school_id', schoolId).eq('admission_number', admissionNumber).maybeSingle(),
      ),
  });
}

export function useTeacherByPhone(schoolId?: string, phone?: string) {
  return useQuery({
    queryKey: ['teacher-claim', schoolId, phone],
    enabled: Boolean(schoolId && phone),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('teachers')
          .select('*')
          .eq('school_id', schoolId)
          .or(`phone.eq.${phone},tsc_number.eq.${phone}`)
          .maybeSingle(),
      ),
  });
}

export function usePublishedTimetable(schoolId?: string) {
  return useQuery({
    queryKey: ['published-timetable', schoolId],
    enabled: Boolean(schoolId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('timetables')
          .select('*')
          .eq('school_id', schoolId)
          .eq('status', 'published')
          .order('version', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ),
  });
}

export function useClassTimetable(schoolId?: string, classId?: string) {
  const timetable = usePublishedTimetable(schoolId);
  const timetableId = timetable.data?.id;
  const entries = useQuery({
    queryKey: ['timetable', schoolId, classId, timetableId],
    enabled: Boolean(timetableId && classId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('timetable_entries')
          .select('*, subjects(name), teachers(first_name,last_name,name), classes(name)')
          .eq('timetable_id', timetableId)
          .eq('class_id', classId)
          .order('day_of_week')
          .order('start_time'),
      ),
  });
  return { timetable, entries };
}

export function useTeacherTimetable(schoolId?: string, teacherId?: string) {
  const timetable = usePublishedTimetable(schoolId);
  const timetableId = timetable.data?.id;
  const entries = useQuery({
    queryKey: ['teacher-timetable', teacherId, timetableId],
    enabled: Boolean(timetableId && teacherId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('timetable_entries')
          .select('*, subjects(name), teachers(first_name,last_name,name), classes(name)')
          .eq('timetable_id', timetableId)
          .eq('teacher_id', teacherId)
          .order('day_of_week')
          .order('start_time'),
      ),
  });
  return { timetable, entries };
}

export function useStudentReportCards(studentId?: string) {
  return useQuery({
    queryKey: ['reports', studentId],
    enabled: Boolean(studentId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('report_cards')
          .select('*')
          .eq('student_id', studentId)
          .order('created_at', { ascending: false }),
      ) as Promise<ReportCard[]>,
  });
}

export function useStudentExamResults(studentId?: string) {
  return useQuery({
    queryKey: ['exam-results', studentId],
    enabled: Boolean(studentId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('exam_results')
          .select('*, subjects(name), exams(name,term,year)')
          .eq('student_id', studentId)
          .order('created_at', { ascending: false }),
      ),
  });
}

export function useCoursesForStudent(studentId?: string, classId?: string) {
  return useQuery({
    queryKey: ['courses', 'student', studentId, classId],
    enabled: Boolean(studentId || classId),
    queryFn: async () =>
      throwIfError(
        await supabase
          .from('courses')
          .select('*, subjects(name), teachers(first_name,last_name,name)')
          .or(`class_id.eq.${classId},id.in.(${studentId ?? '00000000-0000-0000-0000-000000000000'})`)
          .limit(30),
      ),
  });
}

export function useCoursesForTeacher(teacherId?: string) {
  return useQuery({
    queryKey: ['courses', 'teacher', teacherId],
    enabled: Boolean(teacherId),
    queryFn: async () =>
      throwIfError(
        await supabase.from('courses').select('*, subjects(name), classes(name)').eq('teacher_id', teacherId).limit(50),
      ),
  });
}

export function useTeacherClasses(teacherId?: string) {
  return useQuery({
    queryKey: ['teacher-classes', teacherId],
    enabled: Boolean(teacherId),
    queryFn: async () => {
      const [subjectAssignments, classTeacher] = await Promise.all([
        supabase.from('teacher_subject_assignments').select('*, subjects(name), classes(name)').eq('teacher_id', teacherId),
        supabase.from('class_teacher_assignments').select('*, classes(name)').eq('teacher_id', teacherId),
      ]);
      if (subjectAssignments.error) throw subjectAssignments.error;
      if (classTeacher.error) throw classTeacher.error;
      return { subjectAssignments: subjectAssignments.data ?? [], classTeacher: classTeacher.data ?? [] };
    },
  });
}

export function useCurrentStudent(schoolId?: string) {
  return useQuery({
    queryKey: ['current-student', schoolId],
    enabled: Boolean(schoolId),
    queryFn: async () => {
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth.user?.id;
      if (!userId) return null;
      return throwIfError(
        await supabase
          .from('students')
          .select('*, classes(name)')
          .eq('school_id', schoolId)
          .eq('user_id', userId)
          .maybeSingle(),
      );
    },
  });
}

export function useCurrentTeacher(schoolId?: string) {
  return useQuery({
    queryKey: ['current-teacher', schoolId],
    enabled: Boolean(schoolId),
    queryFn: async () => {
      const { data: auth } = await supabase.auth.getUser();
      const userId = auth.user?.id;
      if (!userId) return null;
      return throwIfError(await supabase.from('teachers').select('*').eq('school_id', schoolId).eq('user_id', userId).maybeSingle());
    },
  });
}

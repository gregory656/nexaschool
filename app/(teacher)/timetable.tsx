import { Body, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { TimetableGrid } from '@/src/components/TimetableGrid';
import { useCurrentTeacher, useTeacherTimetable } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function TeacherTimetable() {
  const school = useSessionStore((state) => state.school);
  const teacher = useCurrentTeacher(school?.id);
  const timetable = useTeacherTimetable(school?.id, teacher.data?.id);
  return (
    <Screen refreshing={timetable.entries.isRefetching} onRefresh={() => timetable.entries.refetch()}>
      <Muted>Published lessons</Muted>
      <Title>Teacher timetable</Title>
      <Body>Double lessons and break bands are kept visible for fast lesson planning.</Body>
      <TimetableGrid entries={timetable.entries.data ?? []} audience="teacher" />
    </Screen>
  );
}

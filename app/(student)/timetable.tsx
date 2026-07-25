import { Body, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { TimetableGrid } from '@/src/components/TimetableGrid';
import { useClassTimetable, useCurrentStudent } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function StudentTimetable() {
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  const timetable = useClassTimetable(school?.id, student.data?.class_id);
  return (
    <Screen refreshing={timetable.entries.isRefetching} onRefresh={() => timetable.entries.refetch()}>
      <Muted>{student.data?.classes?.name ?? 'Class timetable'}</Muted>
      <Title>Timetable</Title>
      <Body>Breaks and double lessons are shown with stronger bands for fast scanning.</Body>
      <TimetableGrid entries={timetable.entries.data ?? []} audience="student" />
    </Screen>
  );
}

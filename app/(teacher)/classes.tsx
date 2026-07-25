import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { StatusBadge } from '@/src/components/StatusBadge';
import { Screen } from '@/src/components/Screen';
import { useCurrentTeacher, useTeacherClasses } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function TeacherClasses() {
  const school = useSessionStore((state) => state.school);
  const teacher = useCurrentTeacher(school?.id);
  const classes = useTeacherClasses(teacher.data?.id);
  const subjectAssignments = classes.data?.subjectAssignments ?? [];
  const classTeacher = classes.data?.classTeacher ?? [];
  return (
    <Screen refreshing={classes.isRefetching} onRefresh={() => classes.refetch()}>
      <Muted>Subjects and class teacher roles</Muted>
      <Title>Classes</Title>
      {!subjectAssignments.length && !classTeacher.length ? <EmptyState title="No classes linked" message="Teacher assignments will appear after admin links subjects/classes." icon="albums-outline" /> : null}
      {classTeacher.map((item: any) => (
        <AppCard key={`ct-${item.id}`}>
          <StatusBadge label="Class TR" tone="success" />
          <Heading>{item.classes?.name ?? 'Class'}</Heading>
          <Body>Class teacher assignment</Body>
        </AppCard>
      ))}
      {subjectAssignments.map((item: any) => (
        <AppCard key={item.id}>
          <Heading>{item.subjects?.name ?? 'Subject'}</Heading>
          <Body>{item.classes?.name ?? 'Class'} | Lessons per week {item.lessons_per_week ?? '--'}</Body>
        </AppCard>
      ))}
    </Screen>
  );
}

import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { useCoursesForTeacher, useCurrentTeacher } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function TeacherLearning() {
  const school = useSessionStore((state) => state.school);
  const teacher = useCurrentTeacher(school?.id);
  const courses = useCoursesForTeacher(teacher.data?.id);
  return (
    <Screen refreshing={courses.isRefetching} onRefresh={() => courses.refetch()}>
      <Muted>Courses, lesson plans, materials</Muted>
      <Title>Learning</Title>
      {!courses.data?.length ? <EmptyState title="No courses assigned" message="Assigned courses will appear here with materials, assignments, homework, and discussions." icon="library-outline" /> : null}
      {courses.data?.map((course: any) => (
        <AppCard key={course.id}>
          <Heading>{course.title ?? course.subjects?.name ?? 'Course'}</Heading>
          <Body>{course.classes?.name ?? 'Class'} | Create materials, assignments, and discussions.</Body>
        </AppCard>
      ))}
    </Screen>
  );
}

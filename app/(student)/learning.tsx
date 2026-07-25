import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { useCoursesForStudent, useCurrentStudent } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function StudentLearning() {
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  const courses = useCoursesForStudent(student.data?.id, student.data?.class_id);
  return (
    <Screen refreshing={courses.isRefetching} onRefresh={() => courses.refetch()}>
      <Muted>Courses, materials, assignments</Muted>
      <Title>Learning</Title>
      {!courses.data?.length ? <EmptyState title="No courses loaded" message="Courses and class enrollments will appear after the school enables learning access." icon="library-outline" /> : null}
      {courses.data?.map((course: any) => (
        <AppCard key={course.id}>
          <Heading>{course.title ?? course.subjects?.name ?? 'Course'}</Heading>
          <Body>{course.description ?? 'Materials, assignments, homework, and discussions are available inside this course.'}</Body>
        </AppCard>
      ))}
    </Screen>
  );
}

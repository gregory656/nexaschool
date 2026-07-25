import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { MetricCard } from '@/src/components/MetricCard';
import { Screen } from '@/src/components/Screen';
import { useCoursesForTeacher, useCurrentTeacher, useTeacherTimetable } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';
import { StyleSheet, View } from 'react-native';

export default function TeacherHome() {
  const school = useSessionStore((state) => state.school);
  const teacher = useCurrentTeacher(school?.id);
  const courses = useCoursesForTeacher(teacher.data?.id);
  const timetable = useTeacherTimetable(school?.id, teacher.data?.id);
  return (
    <Screen refreshing={teacher.isRefetching} onRefresh={() => {
      teacher.refetch();
      courses.refetch();
      timetable.entries.refetch();
    }}>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Teacher dashboard</Title>
      <View style={styles.metrics}>
        <MetricCard label="Courses" value={String(courses.data?.length ?? 0)} icon="library-outline" />
        <MetricCard label="Lessons" value={String(timetable.entries.data?.length ?? 0)} icon="calendar-outline" tone={colors.info} />
      </View>
      <AppCard style={styles.card}>
        <Heading>Today lessons</Heading>
        <Body>{timetable.entries.data?.[0]?.subjects?.name ?? 'Published timetable entries will appear here after your teacher account is linked.'}</Body>
      </AppCard>
      <AppCard style={styles.card}>
        <Heading>Quick actions</Heading>
        <AppButton title="Create assignment" icon="create-outline" onPress={() => {}} />
        <AppButton title="Review submissions" icon="file-tray-full-outline" variant="secondary" onPress={() => {}} />
        <AppButton title="Mark attendance" icon="checkbox-outline" variant="secondary" onPress={() => {}} />
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  metrics: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  card: {
    gap: spacing.md,
  },
});

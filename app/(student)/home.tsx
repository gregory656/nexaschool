import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { MetricCard } from '@/src/components/MetricCard';
import { Screen } from '@/src/components/Screen';
import { useClassTimetable, useCurrentStudent, useStudentReportCards } from '@/src/features/data';
import { money } from '@/src/lib/format';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

export default function StudentHome() {
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  const profile = student.data;
  const reports = useStudentReportCards(profile?.id);
  const timetable = useClassTimetable(school?.id, profile?.class_id);
  const latestReport = reports.data?.[0];
  const nextLesson = timetable.entries.data?.[0];

  return (
    <Screen refreshing={student.isRefetching || reports.isRefetching} onRefresh={() => {
      student.refetch();
      reports.refetch();
      timetable.entries.refetch();
    }}>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Hello, {profile?.first_name ?? 'Student'}</Title>
      <View style={styles.metrics}>
        <MetricCard label="Mean" value={String(latestReport?.mean_score ?? '--')} icon="analytics-outline" />
        <MetricCard label="Fee balance" value={money(profile?.fee_balance)} icon="wallet-outline" tone={colors.warning} />
      </View>
      <AppCard style={styles.card}>
        <Heading>Next lesson</Heading>
        {nextLesson ? (
          <>
            <Body>{nextLesson.subjects?.name ?? nextLesson.label ?? 'Lesson'}</Body>
            <Muted>{nextLesson.start_time} - {nextLesson.end_time}</Muted>
          </>
        ) : (
          <EmptyState title="No lesson loaded" message="Published timetable entries will appear after your student profile is linked." icon="calendar-outline" />
        )}
      </AppCard>
      <AppCard style={styles.card}>
        <Heading>Latest report</Heading>
        <Body>{latestReport ? `${latestReport.term ?? 'Term'} ${latestReport.year ?? ''} - ${latestReport.mean_grade ?? 'Grade pending'}` : 'No report card loaded yet.'}</Body>
        <AppButton title="Open reports" icon="reader-outline" variant="secondary" onPress={() => router.push('/(student)/reports')} />
      </AppCard>
      <AppCard style={styles.card}>
        <Heading>Upcoming</Heading>
        <Body>{latestReport?.upcoming_events ?? 'Assignments, homework, and school events will appear here.'}</Body>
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

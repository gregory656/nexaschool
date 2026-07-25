import { router } from 'expo-router';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { useCurrentStudent, useStudentReportCards } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function StudentReports() {
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  const reports = useStudentReportCards(student.data?.id);
  return (
    <Screen refreshing={reports.isRefetching} onRefresh={() => reports.refetch()}>
      <Muted>{student.data?.admission_number ?? '@student'}</Muted>
      <Title>Report cards</Title>
      {!reports.data?.length ? <EmptyState title="No reports yet" message="Published report cards will appear here. If RLS blocks access, ask admin to enable student read policies." icon="reader-outline" /> : null}
      {reports.data?.map((report) => (
        <AppCard key={report.id}>
          <Heading>{report.term ?? 'Term'} {report.year ?? ''}</Heading>
          <Body>Mean {report.mean_score ?? '--'} - Grade {report.mean_grade ?? '--'}</Body>
          <Muted>Position {report.position ?? '--'} / {report.class_size ?? '--'} | Code {report.verification_code ?? 'Pending'}</Muted>
          <AppButton title="View report" icon="open-outline" variant="secondary" onPress={() => router.push({ pathname: '/(student)/report-detail', params: { id: report.id } })} />
        </AppCard>
      ))}
    </Screen>
  );
}

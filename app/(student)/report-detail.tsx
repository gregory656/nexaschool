import { useLocalSearchParams } from 'expo-router';

import { ReportCardView } from '@/src/components/ReportCardView';
import { Screen } from '@/src/components/Screen';
import { useCurrentStudent, useStudentReportCards } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function StudentReportDetail() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  const reports = useStudentReportCards(student.data?.id);
  const report = reports.data?.find((item) => item.id === id) ?? reports.data?.[0];
  return (
    <Screen>
      <ReportCardView report={report} school={school} student={student.data} />
    </Screen>
  );
}

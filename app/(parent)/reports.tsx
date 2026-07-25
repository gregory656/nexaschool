import { ReportCardView } from '@/src/components/ReportCardView';
import { Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';

export default function ParentReports() {
  const school = useSessionStore((state) => state.school);
  return (
    <Screen>
      <Muted>Selected child report</Muted>
      <Title>Reports</Title>
      <ReportCardView school={school} />
    </Screen>
  );
}

import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { MetricCard } from '@/src/components/MetricCard';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';

export default function ParentHome() {
  const school = useSessionStore((state) => state.school);
  return (
    <Screen>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Parent dashboard</Title>
      <MetricCard label="Fee balance" value="Link child" icon="wallet-outline" tone={colors.warning} />
      <AppCard>
        <Heading>Selected child</Heading>
        <EmptyState
          title="Child link pending"
          message="Parent dashboards need guardian_student_links policies. Once linked, reports, fees, attendance, timetable, and learning status load here."
          icon="people-outline"
        />
      </AppCard>
      <AppCard>
        <Heading>Upcoming events</Heading>
        <Body>Closing and opening dates from the latest report card will appear for the selected child.</Body>
      </AppCard>
    </Screen>
  );
}

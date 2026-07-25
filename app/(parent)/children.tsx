import { EmptyState } from '@/src/components/EmptyState';
import { Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';

export default function Children() {
  const school = useSessionStore((state) => state.school);
  return (
    <Screen>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Children</Title>
      <EmptyState title="No children linked" message="Ask the school admin to link guardian and student records for mobile parent access." icon="people-outline" />
    </Screen>
  );
}

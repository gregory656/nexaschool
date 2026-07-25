import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';

export default function ParentProfile() {
  const school = useSessionStore((state) => state.school);
  return (
    <Screen>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Profile</Title>
      <AppCard>
        <Heading>Guardian account</Heading>
        <Body>Guardian profile details will load from the linked auth user and guardians table.</Body>
      </AppCard>
    </Screen>
  );
}

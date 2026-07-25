import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';

export default function Contact() {
  const school = useSessionStore((state) => state.school);
  return (
    <Screen>
      <Muted>@{school?.mobile_username ?? 'school'}</Muted>
      <Title>Contact school</Title>
      <AppCard>
        <Heading>{school?.name ?? 'Nexa School'}</Heading>
        <Body>Phone: {school?.phone ?? 'Not published'}</Body>
        <Body>Email: {school?.email ?? 'Not published'}</Body>
        <Body>Address: {school?.address ?? 'Not published'}</Body>
      </AppCard>
    </Screen>
  );
}

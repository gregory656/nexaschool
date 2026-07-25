import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useCurrentTeacher } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function TeacherProfile() {
  const school = useSessionStore((state) => state.school);
  const teacher = useCurrentTeacher(school?.id);
  return (
    <Screen>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Profile</Title>
      <AppCard>
        <Heading>{teacher.data?.name ?? ([teacher.data?.first_name, teacher.data?.last_name].filter(Boolean).join(' ') || 'Teacher profile pending')}</Heading>
        <Body>Phone: {teacher.data?.phone ?? 'Not linked'}</Body>
        <Body>TSC: {teacher.data?.tsc_number ?? 'Not linked'}</Body>
      </AppCard>
    </Screen>
  );
}

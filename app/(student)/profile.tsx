import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useCurrentStudent } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';

export default function StudentProfile() {
  const school = useSessionStore((state) => state.school);
  const student = useCurrentStudent(school?.id);
  return (
    <Screen>
      <Muted>{school?.name ?? 'Nexa School'}</Muted>
      <Title>Profile</Title>
      <AppCard>
        <Heading>{student.data?.name ?? ([student.data?.first_name, student.data?.last_name].filter(Boolean).join(' ') || 'Student profile pending')}</Heading>
        <Body>Admission: {student.data?.admission_number ?? 'Not linked'}</Body>
        <Body>Class: {student.data?.classes?.name ?? 'Not linked'}</Body>
      </AppCard>
    </Screen>
  );
}

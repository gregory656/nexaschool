import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';
import { spacing } from '@/src/theme/spacing';

export default function GuestHome() {
  const school = useSessionStore((state) => state.school);
  const setRole = useSessionStore((state) => state.setRole);
  return (
    <Screen>
      <View style={styles.header}>
        <Image source={school?.logo_url ? { uri: school.logo_url } : require('@/assets/images/image.png')} style={styles.logo} contentFit="cover" />
        <View style={styles.copy}>
          <Muted>@{school?.mobile_username ?? 'school'}</Muted>
          <Title>{school?.name ?? 'Nexa School'}</Title>
          <Body>{school?.motto ?? 'A premium academic mobile portal for the school community.'}</Body>
        </View>
      </View>
      <AppCard style={styles.card}>
        <Heading>School profile</Heading>
        <Body>Phone: {school?.phone ?? 'Not published'}</Body>
        <Body>Email: {school?.email ?? 'Not published'}</Body>
        <Body>Address: {school?.address ?? 'Not published'}</Body>
      </AppCard>
      <AppCard style={styles.card}>
        <Heading>Continue as</Heading>
        <AppButton title="Teacher" icon="briefcase-outline" onPress={() => {
          setRole('teacher');
          router.push('/(auth)/login');
        }} />
        <AppButton title="Student" icon="book-outline" variant="secondary" onPress={() => {
          setRole('student');
          router.push('/(auth)/login');
        }} />
        <AppButton title="Parent / Guardian" icon="people-outline" variant="secondary" onPress={() => {
          setRole('parent');
          router.push('/(auth)/login');
        }} />
      </AppCard>
      <AppButton title="Contact school" icon="call-outline" variant="ghost" onPress={() => router.push('/(guest)/contact')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.lg,
  },
  logo: {
    borderRadius: 28,
    height: 144,
    width: 144,
  },
  copy: {
    gap: spacing.sm,
  },
  card: {
    gap: spacing.md,
  },
});

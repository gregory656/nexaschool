import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { useSessionStore } from '@/src/store/sessionStore';
import { spacing } from '@/src/theme/spacing';

export default function RolePicker() {
  const school = useSessionStore((state) => state.school);
  const setRole = useSessionStore((state) => state.setRole);

  function choose(role: 'teacher' | 'student' | 'parent' | 'guest') {
    setRole(role);
    if (role === 'guest') router.push('/(guest)/home');
    else router.push('/(auth)/login');
  }

  return (
    <Screen>
      <Image source={require('@/assets/images/image.png')} style={styles.logo} contentFit="cover" />
      <View style={styles.copy}>
        <Muted>@{school?.mobile_username ?? 'school'}</Muted>
        <Title>{school?.name ?? 'Nexa School'}</Title>
        <Body>{school?.motto ?? 'Choose the portal you want to open.'}</Body>
      </View>
      <AppCard style={styles.card}>
        <Heading>Open portal</Heading>
        <AppButton title="Teacher" icon="briefcase-outline" onPress={() => choose('teacher')} />
        <AppButton title="Student" icon="book-outline" variant="secondary" onPress={() => choose('student')} />
        <AppButton title="Parent / Guardian" icon="people-outline" variant="secondary" onPress={() => choose('parent')} />
        <AppButton title="Guest" icon="person-outline" variant="ghost" onPress={() => choose('guest')} />
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logo: {
    borderRadius: 24,
    height: 116,
    width: 116,
  },
  copy: {
    gap: spacing.sm,
  },
  card: {
    gap: spacing.md,
  },
});

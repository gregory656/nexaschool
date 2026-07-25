import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, TextInput, View } from 'react-native';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { useSchoolLookup } from '@/src/features/data';
import { cleanSchoolUsername } from '@/src/lib/format';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

export default function SchoolLookup() {
  const [username, setUsername] = useState('');
  const [submitted, setSubmitted] = useState('');
  const { data, isFetching, error } = useSchoolLookup(submitted);
  const setSchool = useSessionStore((state) => state.setSchool);
  const hydrateSchool = useSessionStore((state) => state.hydrateSchool);

  useEffect(() => {
    hydrateSchool();
  }, [hydrateSchool]);

  async function continueWithSchool() {
    if (!data) return;
    await setSchool(data);
    router.push('/(auth)/role-picker');
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <Image source={require('@/assets/images/image.png')} style={styles.logo} contentFit="cover" />
        <View style={styles.heroCopy}>
          <Muted>Nexa School mobile portal</Muted>
          <Title>Find your school</Title>
          <Body>Enter the school app username to open the right portal for guests, students, parents, and teachers.</Body>
        </View>
      </View>

      <AppCard style={styles.lookup}>
        <Heading>School username</Heading>
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={setUsername}
          placeholder="@nexacademy"
          placeholderTextColor={colors.muted}
          style={styles.input}
          value={username}
        />
        <AppButton title="Look up school" icon="search" onPress={() => setSubmitted(cleanSchoolUsername(username))} disabled={username.trim().length < 2} />
      </AppCard>

      {isFetching ? <ActivityIndicator color={colors.primary} /> : null}
      {error ? <EmptyState title="Lookup failed" message="The school profile could not be loaded. Check the username or RLS policy for guest school access." icon="warning-outline" /> : null}
      {submitted && !isFetching && !data && !error ? (
        <EmptyState title="School not found" message="Confirm the app username with the school office and try again." icon="school-outline" />
      ) : null}

      {data ? (
        <AppCard style={styles.school}>
          <Heading>{data.name ?? 'School found'}</Heading>
          <Body>{data.motto ?? 'Welcome to the mobile school portal.'}</Body>
          <Muted>@{data.mobile_username ?? submitted}</Muted>
          <View style={styles.actions}>
            <AppButton title="Continue" icon="arrow-forward" onPress={continueWithSchool} />
            <AppButton title="Guest profile" icon="person-outline" variant="secondary" onPress={async () => {
              await setSchool(data);
              router.push('/(guest)/home');
            }} />
          </View>
        </AppCard>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.lg,
  },
  logo: {
    borderRadius: 24,
    height: 128,
    width: 128,
  },
  heroCopy: {
    gap: spacing.sm,
  },
  lookup: {
    gap: spacing.md,
  },
  input: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    minHeight: 52,
    paddingHorizontal: spacing.md,
  },
  school: {
    gap: spacing.sm,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});

import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput } from 'react-native';

import { AppButton } from '@/src/components/AppButton';
import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { Screen } from '@/src/components/Screen';
import { supabase } from '@/src/lib/supabase';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const role = useSessionStore((state) => state.role);

  async function signIn() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      Alert.alert('Login failed', error.message);
      return;
    }
    router.replace(role === 'teacher' ? '/(teacher)/home' : role === 'parent' ? '/(parent)/home' : '/(student)/home');
  }

  return (
    <Screen>
      <Muted>{role ? `${role.toUpperCase()} PORTAL` : 'PORTAL LOGIN'}</Muted>
      <Title>Welcome back</Title>
      <Body>Use the account activated by your school admin. First-time users can claim access below.</Body>
      <AppCard style={styles.card}>
        <Heading>Sign in</Heading>
        <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="Email" placeholderTextColor={colors.muted} style={styles.input} value={email} onChangeText={setEmail} />
        <TextInput placeholder="Password" placeholderTextColor={colors.muted} secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
        <AppButton title={loading ? 'Signing in...' : 'Sign in'} icon="log-in-outline" onPress={signIn} disabled={loading || !email || !password} />
        <AppButton title="Claim mobile access" icon="key-outline" variant="secondary" onPress={() => router.push('/(auth)/claim')} />
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  input: {
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.text,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
});

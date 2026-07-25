import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/src/theme/colors';

type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const toneColor: Record<Tone, string> = {
  success: colors.primary,
  warning: colors.warning,
  danger: colors.danger,
  info: colors.info,
  neutral: colors.muted,
};

export function StatusBadge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return (
    <View style={[styles.badge, { borderColor: toneColor[tone], backgroundColor: `${toneColor[tone]}12` }]}>
      <Text style={[styles.text, { color: toneColor[tone] }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  text: {
    fontSize: 12,
    fontWeight: '800',
  },
});

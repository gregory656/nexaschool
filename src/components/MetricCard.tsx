import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/src/components/AppCard';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

export function MetricCard({
  label,
  value,
  icon,
  tone = colors.primary,
}: {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  tone?: string;
}) {
  return (
    <AppCard style={styles.card}>
      <View style={[styles.icon, { backgroundColor: `${tone}14` }]}>
        <Ionicons name={icon} size={20} color={tone} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.value} numberOfLines={1}>
          {value}
        </Text>
        <Text style={styles.label}>{label}</Text>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.md,
    minWidth: 148,
    padding: spacing.md,
  },
  icon: {
    alignItems: 'center',
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  copy: {
    flex: 1,
  },
  value: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  label: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 2,
  },
});

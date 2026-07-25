import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/src/components/AppCard';
import { EmptyState } from '@/src/components/EmptyState';
import { TimetableEntry } from '@/src/features/data';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

function teacherName(entry: TimetableEntry) {
  const teacher = entry.teachers;
  return teacher?.name ?? [teacher?.first_name, teacher?.last_name].filter(Boolean).join(' ') ?? 'Teacher pending';
}

export function TimetableGrid({ entries, audience }: { entries?: TimetableEntry[]; audience: 'student' | 'teacher' }) {
  const [selectedDay, setSelectedDay] = useState(days[0]);
  const grouped = useMemo(() => {
    return (entries ?? []).reduce<Record<string, TimetableEntry[]>>((acc, entry) => {
      const day = entry.day_of_week ?? 'Monday';
      acc[day] = [...(acc[day] ?? []), entry];
      return acc;
    }, {});
  }, [entries]);
  const rows = grouped[selectedDay] ?? [];

  return (
    <View style={styles.wrap}>
      <View style={styles.days}>
        {days.map((day) => (
          <Pressable key={day} onPress={() => setSelectedDay(day)} style={[styles.day, selectedDay === day && styles.dayActive]}>
            <Text style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>{day.slice(0, 3)}</Text>
          </Pressable>
        ))}
      </View>
      {rows.length === 0 ? (
        <EmptyState title="No timetable entries" message="Published lessons for this day will appear here." icon="calendar-outline" />
      ) : (
        rows.map((entry) => {
          const isBreak = Boolean(entry.is_break || entry.type === 'break');
          return (
            <AppCard key={entry.id} style={[styles.row, isBreak && styles.breakRow, entry.is_double_lesson && styles.doubleRow]}>
              <View style={styles.timeRail}>
                <Text style={styles.time}>{entry.start_time ?? '--:--'}</Text>
                <Text style={styles.timeMuted}>{entry.end_time ?? '--:--'}</Text>
              </View>
              <View style={styles.lesson}>
                {isBreak ? (
                  <>
                    <Text style={styles.breakTitle}>{entry.label ?? 'Break'}</Text>
                    <Text style={styles.breakMeta}>Full school break</Text>
                  </>
                ) : (
                  <>
                    <View style={styles.lessonHeader}>
                      <Text style={styles.subject} numberOfLines={2}>
                        {entry.subjects?.name ?? entry.label ?? 'Lesson'}
                      </Text>
                      {entry.is_double_lesson ? <Text style={styles.doubleLabel}>Double Lesson</Text> : null}
                    </View>
                    <Text style={styles.meta}>
                      {audience === 'teacher' ? entry.classes?.name ?? 'Class pending' : teacherName(entry)}
                    </Text>
                  </>
                )}
              </View>
            </AppCard>
          );
        })
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md,
  },
  days: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  day: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 999,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 10,
  },
  dayActive: {
    backgroundColor: colors.primaryDeep,
    borderColor: colors.primaryDeep,
  },
  dayText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  dayTextActive: {
    color: colors.card,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  breakRow: {
    backgroundColor: colors.softGreen,
    borderColor: '#A7F3D0',
  },
  doubleRow: {
    borderLeftColor: colors.emerald,
    borderLeftWidth: 5,
  },
  timeRail: {
    alignItems: 'center',
    borderRightColor: colors.border,
    borderRightWidth: 1,
    minWidth: 64,
    paddingRight: spacing.md,
  },
  time: {
    color: colors.primaryDeep,
    fontSize: 13,
    fontWeight: '900',
  },
  timeMuted: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  lesson: {
    flex: 1,
    gap: spacing.xs,
  },
  lessonHeader: {
    gap: spacing.xs,
  },
  subject: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    fontSize: 13,
  },
  doubleLabel: {
    alignSelf: 'flex-start',
    backgroundColor: '#D1FAE5',
    borderRadius: 999,
    color: colors.primaryDeep,
    fontSize: 11,
    fontWeight: '900',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  breakTitle: {
    color: colors.primaryDeep,
    fontSize: 18,
    fontWeight: '900',
  },
  breakMeta: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
});

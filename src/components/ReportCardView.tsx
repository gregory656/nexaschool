import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted } from '@/src/components/AppText';
import { MetricCard } from '@/src/components/MetricCard';
import { ReportCard } from '@/src/features/data';
import { money, shortDate } from '@/src/lib/format';
import { School } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

type Student = {
  first_name?: string | null;
  last_name?: string | null;
  name?: string | null;
  admission_number?: string | null;
  fee_balance?: number | null;
  classes?: { name?: string | null } | null;
};

const fallbackRows = [
  { subject: 'Mathematics', test1: 74, test2: 79, test3: 82, avg: 78, dev: 3, teacher: 'Subject teacher' },
  { subject: 'English', test1: 68, test2: 71, test3: 73, avg: 71, dev: 2, teacher: 'Subject teacher' },
  { subject: 'Science', test1: 81, test2: 84, test3: 86, avg: 84, dev: 2, teacher: 'Subject teacher' },
];

export function ReportCardView({ report, school, student }: { report?: ReportCard; school?: School | null; student?: Student | null }) {
  const rows: Record<string, string | number | null>[] = report?.multi_exam_payload?.rows?.length ? report.multi_exam_payload.rows : fallbackRows;
  const exams = report?.multi_exam_payload?.exams?.length ? report.multi_exam_payload.exams : ['Opener Exam', 'Mid Term Exam', 'End Term Exam'];
  const studentName = student?.name ?? [student?.first_name, student?.last_name].filter(Boolean).join(' ') ?? 'Student';

  return (
    <View style={styles.wrap}>
      <AppCard style={styles.header}>
        <Muted>{school?.mobile_username ? `@${school.mobile_username}` : '@school'}</Muted>
        <Heading>{school?.name ?? 'Nexa School'}</Heading>
        <Body>{school?.motto ?? 'Academic report card'}</Body>
        <View style={styles.identityGrid}>
          <Text style={styles.identity}>Student: {studentName}</Text>
          <Text style={styles.identity}>Admission: {student?.admission_number ?? 'Pending'}</Text>
          <Text style={styles.identity}>Class: {student?.classes?.name ?? 'Pending'}</Text>
          <Text style={styles.identity}>Version: {report?.report_version ?? 'v1'}</Text>
        </View>
      </AppCard>

      <View style={styles.metrics}>
        <MetricCard label="Total" value={String(report?.total_marks ?? 417)} icon="stats-chart" />
        <MetricCard label="Mean" value={String(report?.mean_score ?? 78)} icon="analytics" tone={colors.info} />
      </View>
      <View style={styles.metrics}>
        <MetricCard label="Grade" value={report?.mean_grade ?? 'B+'} icon="ribbon" tone={colors.emerald} />
        <MetricCard label="Fees" value={money(student?.fee_balance)} icon="wallet" tone={colors.warning} />
      </View>

      <AppCard>
        <Heading>Multi-Test Summary</Heading>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.table}>
            <View style={[styles.tr, styles.thRow]}>
              {['Subject', 'Test 1', 'Test 2', 'Test 3', 'Avg', 'Dev'].map((label) => (
                <Text key={label} style={[styles.td, styles.th]}>
                  {label}
                </Text>
              ))}
            </View>
            {rows.map((row, index) => (
              <View key={`${row.subject}-${index}`} style={styles.tr}>
                <Text style={[styles.td, styles.subjectCell]} numberOfLines={2}>
                  {String(row.subject ?? row.subject_name ?? 'Subject')}
                </Text>
                <Text style={styles.td}>{String(row.test1 ?? row.test_1 ?? '-')}</Text>
                <Text style={styles.td}>{String(row.test2 ?? row.test_2 ?? '-')}</Text>
                <Text style={styles.td}>{String(row.test3 ?? row.test_3 ?? '-')}</Text>
                <Text style={styles.td}>{String(row.avg ?? row.average ?? '-')}</Text>
                <Text style={styles.td}>{Number(row.dev ?? 0) > 0 ? 'Up' : Number(row.dev ?? 0) < 0 ? 'Down' : '0'}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
        <View style={styles.mapping}>
          {exams.slice(0, 3).map((name, index) => (
            <Muted key={`${name}-${index}`}>{`Test ${index + 1} = ${name}`}</Muted>
          ))}
        </View>
      </AppCard>

      <AppCard>
        <Heading>Subject Performance</Heading>
        {rows.map((row, index) => {
          const avg = Number(row.avg ?? row.average ?? 70);
          return (
            <View key={`bar-${row.subject}-${index}`} style={styles.barRow}>
              <Text style={styles.barLabel} numberOfLines={1}>
                {String(row.subject ?? row.subject_name ?? 'Subject')}
              </Text>
              <View style={styles.barTrack}>
                <View style={[styles.bar, { width: `${Math.min(100, avg)}%` }]} />
              </View>
              <Text style={styles.barValue}>{avg}</Text>
            </View>
          );
        })}
      </AppCard>

      <AppCard>
        <Heading>Prediction</Heading>
        <Body>{report?.prediction ?? 'Projected next mean is stable with strongest growth in Science and Mathematics focus areas.'}</Body>
      </AppCard>

      <AppCard>
        <Heading>Class Teacher Remarks</Heading>
        <Body>{report?.class_teacher_remarks ?? 'Consistent progress. Keep improving daily study discipline and assignment completion.'}</Body>
      </AppCard>

      <AppCard>
        <Heading>Principal Remarks</Heading>
        <Body>{report?.principal_remarks ?? 'A promising academic record. Maintain focus and uphold the school values.'}</Body>
        <Muted>{school?.principal_name ?? 'Principal'}</Muted>
      </AppCard>

      <AppCard>
        <Heading>Term Dates</Heading>
        <Body>Closing: {shortDate(report?.closing_date)}</Body>
        <Body>Opening: {shortDate(report?.opening_date)}</Body>
        <Body>Events: {report?.upcoming_events ?? 'Events will be announced by the school.'}</Body>
        <Muted>Verification code: {report?.verification_code ?? 'Pending'}</Muted>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
  },
  identityGrid: {
    borderTopColor: colors.border,
    borderTopWidth: 1,
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingTop: spacing.md,
  },
  identity: {
    color: colors.inkSoft,
    fontSize: 13,
    fontWeight: '700',
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  table: {
    marginTop: spacing.md,
    minWidth: 620,
  },
  tr: {
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: 'row',
  },
  thRow: {
    backgroundColor: colors.softGreen,
  },
  td: {
    color: colors.inkSoft,
    fontSize: 13,
    padding: spacing.sm,
    width: 86,
  },
  th: {
    color: colors.primaryDeep,
    fontWeight: '900',
  },
  subjectCell: {
    color: colors.text,
    fontWeight: '800',
    width: 160,
  },
  mapping: {
    gap: 2,
    marginTop: spacing.md,
  },
  barRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  barLabel: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
    width: 96,
  },
  barTrack: {
    backgroundColor: colors.border,
    borderRadius: 999,
    flex: 1,
    height: 10,
    overflow: 'hidden',
  },
  bar: {
    backgroundColor: colors.primary,
    height: '100%',
  },
  barValue: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    width: 30,
  },
});

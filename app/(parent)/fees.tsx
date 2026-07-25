import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { MetricCard } from '@/src/components/MetricCard';
import { Screen } from '@/src/components/Screen';
import { colors } from '@/src/theme/colors';

export default function ParentFees() {
  return (
    <Screen>
      <Muted>Selected child</Muted>
      <Title>Fees</Title>
      <MetricCard label="Current balance" value="KES --" icon="wallet-outline" tone={colors.warning} />
      <AppCard>
        <Heading>Payment history</Heading>
        <Body>Payment rows will appear when the finance payment table is confirmed. Current balance reads from students.fee_balance.</Body>
      </AppCard>
    </Screen>
  );
}

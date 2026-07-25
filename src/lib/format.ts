import { format, parseISO } from 'date-fns';

export function shortDate(value?: string | null) {
  if (!value) return 'Not set';
  try {
    return format(parseISO(value), 'd MMM yyyy');
  } catch {
    return value;
  }
}

export function cleanSchoolUsername(value: string) {
  return value.trim().replace(/^@/, '').toLowerCase();
}

export function money(value?: number | string | null) {
  const amount = Number(value ?? 0);
  return `KES ${amount.toLocaleString()}`;
}

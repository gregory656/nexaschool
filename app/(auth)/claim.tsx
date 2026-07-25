import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { AppCard } from '@/src/components/AppCard';
import { Body, Heading, Muted, Title } from '@/src/components/AppText';
import { EmptyState } from '@/src/components/EmptyState';
import { Screen } from '@/src/components/Screen';
import { useStudentByAdmission, useTeacherByPhone } from '@/src/features/data';
import { useSessionStore } from '@/src/store/sessionStore';
import { colors } from '@/src/theme/colors';
import { spacing } from '@/src/theme/spacing';

export default function Claim() {
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const school = useSessionStore((state) => state.school);
  const role = useSessionStore((state) => state.role);
  const student = useStudentByAdmission(role === 'student' ? school?.id : undefined, identifier);
  const teacher = useTeacherByPhone(role === 'teacher' ? school?.id : undefined, identifier);
  const foundStudent = student.data;
  const foundTeacher = teacher.data;

  return (
    <Screen>
      <Muted>@{school?.mobile_username ?? 'school'}</Muted>
      <Title>Claim access</Title>
      <Body>We check school records first. If the mobile auth identity is not linked yet, the app will tell the user to ask the admin to activate access.</Body>
      <AppCard style={styles.card}>
        <Heading>{role === 'teacher' ? 'Teacher claim' : role === 'parent' ? 'Parent claim' : 'Student claim'}</Heading>
        <TextInput
          autoCapitalize="none"
          placeholder={role === 'teacher' ? 'TSC number or phone' : role === 'parent' ? 'Guardian phone or admission number' : 'Admission number'}
          placeholderTextColor={colors.muted}
          style={styles.input}
          value={identifier}
          onChangeText={setIdentifier}
        />
        <TextInput placeholder="Report verification code if available" placeholderTextColor={colors.muted} style={styles.input} value={code} onChangeText={setCode} />
        {foundStudent ? (
          <EmptyState title="Student record found" message="Mobile account activation must be completed by the school admin before password login is available." icon="checkmark-circle-outline" />
        ) : null}
        {foundTeacher ? (
          <EmptyState
            title={foundTeacher.user_id ? 'Teacher linked' : 'Teacher found'}
            message={foundTeacher.user_id ? 'Use the login screen with your school account credentials.' : 'Mobile account not activated. Ask admin to link your staff account.'}
            icon="briefcase-outline"
          />
        ) : null}
        {role === 'parent' ? (
          <EmptyState
            title="Guardian linking pending"
            message="Parent access needs guardian_student_links with school_id, guardian_id, student_id, and relationship. UI is ready for that policy/table."
            icon="people-outline"
          />
        ) : null}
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

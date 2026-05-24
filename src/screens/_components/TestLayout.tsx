import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette } from '../../theme';

type Props = {
  interaction: string;
  description: string;
  expected: string;
  origin: string;
  type: 'Nativo' | 'Propriedade';
  children: ReactNode;
};

export function TestLayout({
  interaction,
  description,
  expected,
  origin,
  type,
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Section label="Interação">
          <Text variant="headlineSmall" style={styles.interactionValue}>
            {interaction}
          </Text>
        </Section>

        <Section label="Descrição">
          <Text variant="bodyMedium" style={styles.value}>
            {description}
          </Text>
        </Section>

        <Section label="Resultado esperado">
          <Text variant="bodyMedium" style={styles.value}>
            {expected}
          </Text>
        </Section>

        <Section label="Origem">
          <Text variant="bodyMedium" style={[styles.value, styles.mono]}>
            {origin}
          </Text>
        </Section>

        <Section label="Tipo">
          <Text variant="bodyMedium" style={styles.value}>
            {type}
          </Text>
        </Section>

        <View style={styles.divider} />

        <Text variant="labelSmall" style={styles.testLabel}>
          COMPONENTE EM TESTE
        </Text>
        <View style={styles.testArea}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="labelSmall" style={styles.sectionLabel}>
        {label.toUpperCase()}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.white,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 48,
  },
  section: {
    marginBottom: 16,
  },
  sectionLabel: {
    color: palette.grey500,
    letterSpacing: 1,
    marginBottom: 4,
  },
  value: {
    color: palette.black,
  },
  interactionValue: {
    color: palette.black,
    fontWeight: '600',
  },
  mono: {
    fontFamily: 'monospace',
    color: palette.grey900,
  },
  divider: {
    height: 1,
    backgroundColor: palette.grey200,
    marginVertical: 16,
  },
  testLabel: {
    color: palette.grey500,
    letterSpacing: 1,
    marginBottom: 12,
  },
  testArea: {
    padding: 20,
    borderWidth: 1,
    borderColor: palette.grey200,
    borderRadius: 8,
    gap: 16,
    backgroundColor: palette.white,
  },
});

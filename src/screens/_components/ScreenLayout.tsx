import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { palette } from '../../theme';

type Props = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function ScreenLayout({ title, description, children }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text variant="titleSmall" style={styles.label}>
          Componente
        </Text>
        <Text variant="headlineMedium" style={styles.title}>
          {title}
        </Text>
        {description ? (
          <Text variant="bodyMedium" style={styles.description}>
            {description}
          </Text>
        ) : null}

        <View style={styles.body}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.white,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 48,
  },
  label: {
    color: palette.grey500,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    color: palette.black,
    fontWeight: '600',
    marginTop: 4,
  },
  description: {
    color: palette.grey500,
    marginTop: 8,
  },
  body: {
    marginTop: 24,
    gap: 16,
  },
});

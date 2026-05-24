import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { palette } from '../../theme';
import { BUTTON_TESTS, type RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Button'>;

export default function ButtonScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text variant="labelSmall" style={styles.label}>
          COMPONENTE
        </Text>
        <Text variant="headlineMedium" style={styles.title}>
          Button
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          Selecione um teste de acessibilidade. Cada tela isola uma interação
          do leitor de tela.
        </Text>

        <View style={styles.list}>
          {BUTTON_TESTS.map(({ route, label }) => (
            <Button
              key={route}
              mode="outlined"
              onPress={() => navigation.navigate(route)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
              textColor={palette.black}
              accessibilityLabel={`Abrir teste ${label}`}
            >
              {label}
            </Button>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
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
  label: {
    color: palette.grey500,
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
    marginBottom: 24,
  },
  list: {
    gap: 12,
  },
  button: {
    borderColor: palette.grey300,
    borderRadius: 8,
    backgroundColor: palette.white,
  },
  buttonContent: {
    minHeight: 56,
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0,
    textAlign: 'left',
    flexShrink: 1,
  },
});

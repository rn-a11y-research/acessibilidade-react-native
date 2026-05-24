import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { palette } from '../theme';
import { COMPONENT_ROUTES, type RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text variant="headlineSmall" style={styles.title}>
          Acessibilidade RN
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle}>
          Selecione um componente para avaliar
        </Text>
      </View>

      <View style={styles.list}>
        {COMPONENT_ROUTES.map(route => (
          <Button
            key={route}
            mode="outlined"
            onPress={() => navigation.navigate(route)}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            textColor={palette.black}
            accessibilityLabel={`Abrir tela do componente ${route}`}
          >
            {route}
          </Button>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: palette.white,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    color: palette.black,
    fontWeight: '600',
  },
  subtitle: {
    color: palette.grey500,
    marginTop: 4,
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
    height: 56,
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
  },
});

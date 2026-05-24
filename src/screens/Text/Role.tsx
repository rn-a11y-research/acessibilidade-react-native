import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const CONTENT = 'Acessibilidade no React Native';

export default function RoleScreen() {
  return (
    <TestLayout
      interaction="Anúncio do papel/role"
      description={
        'Aplica accessibilityRole="header" ao Text. O leitor deve anunciar o papel semântico do componente após ler o conteúdo.'
      }
      expected={
        'O leitor lê o texto e, em seguida, anuncia o papel traduzido para o idioma do sistema (em pt-BR: "Título"; em en-US: "heading").'
      }
      origin={'accessibilityRole="header"'}
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text accessibilityRole="header">{CONTENT}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText accessibilityRole="header">{CONTENT}</PaperText>
      </View>
    </TestLayout>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 6,
  },
  label: {
    color: palette.grey500,
    letterSpacing: 1,
  },
});

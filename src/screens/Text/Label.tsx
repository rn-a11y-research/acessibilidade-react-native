import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const CONTENT = 'Texto visual exibido na tela';

export default function LabelScreen() {
  return (
    <TestLayout
      interaction="Anúncio de rótulo personalizado"
      description="Aplica accessibilityLabel ao Text. O conteúdo visual permanece na tela, mas o leitor deve usar o valor da propriedade no lugar do texto exibido."
      expected={
        'O leitor anuncia "Rótulo personalizado pelo desenvolvedor" em vez de ler o texto visível.'
      }
      origin="accessibilityLabel"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text accessibilityLabel="Rótulo personalizado pelo desenvolvedor">
          {CONTENT}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText accessibilityLabel="Rótulo personalizado pelo desenvolvedor">
          {CONTENT}
        </PaperText>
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

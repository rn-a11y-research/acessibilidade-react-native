import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const CONTENT = 'Enviar';
const LABEL = 'Botão enviar';
const HINT = 'Envia o formulário para o servidor';

export default function HintScreen() {
  return (
    <TestLayout
      interaction="Leitura de hint"
      description="Aplica accessibilityHint junto com accessibilityLabel. O hint é lido após o label, com uma pequena pausa, fornecendo contexto adicional."
      expected={
        'O leitor anuncia o label "Botão enviar" seguido (após pausa) do hint "Envia o formulário para o servidor".'
      }
      origin="accessibilityHint"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text accessibilityLabel={LABEL} accessibilityHint={HINT}>
          {CONTENT}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText accessibilityLabel={LABEL} accessibilityHint={HINT}>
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

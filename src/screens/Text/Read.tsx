import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const CONTENT =
  'Este é um texto comum, sem propriedades de acessibilidade. Ao receber foco, o leitor de tela deve anunciar este conteúdo literalmente.';

export default function ReadScreen() {
  return (
    <TestLayout
      interaction="Leitura do conteúdo textual"
      description="Apresenta um componente Text sem nenhuma propriedade de acessibilidade adicional. Comportamento padrão do React Native."
      expected="O leitor de tela deve ler o conteúdo textual exatamente como está exibido."
      origin="Comportamento nativo"
      type="Nativo"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text>{CONTENT}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText>{CONTENT}</PaperText>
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

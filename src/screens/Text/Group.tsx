import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const TITLE = 'Título principal';
const SUBTITLE = 'Subtítulo explicativo';
const GROUP_LABEL =
  'Cabeçalho do artigo, Título principal, Subtítulo explicativo';

export default function GroupScreen() {
  return (
    <TestLayout
      interaction="Agrupamento de texto aninhado"
      description="Múltiplos componentes Text dentro de uma View pai com accessible={true} e accessibilityLabel. O leitor deve tratar o agrupamento como uma única unidade focável."
      expected={
        'O leitor anuncia uma frase única ("Cabeçalho do artigo, Título principal, Subtítulo explicativo") em vez de focar cada Text separadamente.'
      }
      origin="accessible + accessibilityLabel no pai"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <View accessible={true} accessibilityLabel={GROUP_LABEL}>
          <Text>{TITLE}</Text>
          <Text>{SUBTITLE}</Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <View accessible={true} accessibilityLabel={GROUP_LABEL}>
          <PaperText>{TITLE}</PaperText>
          <PaperText>{SUBTITLE}</PaperText>
        </View>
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

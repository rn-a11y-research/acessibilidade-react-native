import { StyleSheet, Text, View } from 'react-native';

import { TestLayout } from '../_components/TestLayout';
import { palette } from '../../theme';
import { Text as PaperText } from 'react-native-paper';

const CONTENT = 'Este texto não deve ser lido';

export default function HiddenAndroidScreen() {
  return (
    <TestLayout
      interaction="Elemento ignorado pelo leitor"
      description={
        'Aplica importantForAccessibility="no-hide-descendants" ao Text.'
      }
      expected="O leitor deve pular o componente completamente, mesmo havendo conteúdo textual visível."
      origin={'importantForAccessibility="no-hide-descendants"'}
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text importantForAccessibility="no-hide-descendants">{CONTENT}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText importantForAccessibility="no-hide-descendants">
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

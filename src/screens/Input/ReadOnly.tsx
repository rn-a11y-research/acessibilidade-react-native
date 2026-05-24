import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const VALUE = 'teste@exemplo.com';

export default function ReadOnlyScreen() {
  const [value, setValue] = useState(VALUE);

  return (
    <TestLayout
      interaction="Campo somente leitura"
      description="O campo permanece visível e seu valor é lido pelo leitor, mas o duplo toque não abre o teclado virtual."
      expected={`Ao focar, o leitor anuncia "${VALUE}" e campo desativado. Duplo toque não abre o teclado.`}
      origin="editable={false}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          value={value}
          onChangeText={setValue}
          editable={false}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={value}
          onChangeText={setValue}
          editable={false}
        />
      </View>
    </TestLayout>
  );
}

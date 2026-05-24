import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const LABEL = 'Campo de senha';

export default function PasswordScreen() {
  const [nativeValue, setNativeValue] = useState('senha123');
  const [paperValue, setPaperValue] = useState('senha123');

  return (
    <TestLayout
      interaction="Campo de senha"
      description="Aplica secureTextEntry={true}. O leitor deve ler apenas a quantidade de caracteres e não o valor real, indicando que se trata de um campo seguro."
      expected={`Ao focar, o leitor anuncia "${LABEL}, quantidade de caracteres, caixa de edição".`}
      origin="secureTextEntry={true}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          placeholderTextColor={'black'}
          value={nativeValue}
          onChangeText={setNativeValue}
          accessibilityLabel={LABEL}
          secureTextEntry={true}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={paperValue}
          onChangeText={setPaperValue}
          accessibilityLabel={LABEL}
          secureTextEntry={true}
        />
      </View>
    </TestLayout>
  );
}

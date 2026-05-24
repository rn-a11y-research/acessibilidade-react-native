import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const VALUE = 'teste@exemplo.com';

export default function DisabledScreen() {
  const [value, setValue] = useState(VALUE);

  return (
    <TestLayout
      interaction="Estado desabilitado"
      description="O leitor deve anunciar o estado desabilitado após o value."
      expected={`Ao focar, o leitor anuncia "${VALUE}" seguido de "caixa de edição desativado".`}
      origin="accessibilityState={{ disabled: true }}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          value={value}
          onChangeText={setValue}
          accessibilityState={{ disabled: true }}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={value}
          onChangeText={setValue}
          accessibilityState={{ disabled: true }}
        />
      </View>
    </TestLayout>
  );
}

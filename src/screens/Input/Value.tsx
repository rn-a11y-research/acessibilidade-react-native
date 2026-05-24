import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const INITIAL_VALUE = 'teste@exemplo.com';

export default function ValueScreen() {
  const [nativeValue, setNativeValue] = useState(INITIAL_VALUE);
  const [paperValue, setPaperValue] = useState(INITIAL_VALUE);

  return (
    <TestLayout
      interaction="Anúncio de valor digitado"
      description="Os campos vêm pré-preenchidos. Ao focar, o leitor deve anunciar o label seguido do valor atual. Pode-se também apagar e digitar para verificar a leitura caractere a caractere."
      expected={`Ao focar, o leitor anuncia "${INITIAL_VALUE}".`}
      origin="Comportamento nativo"
      type="Nativo"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          placeholderTextColor={'black'}
          value={nativeValue}
          onChangeText={setNativeValue}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={paperValue}
          onChangeText={setPaperValue}
        />
      </View>
    </TestLayout>
  );
}

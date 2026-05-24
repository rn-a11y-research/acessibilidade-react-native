import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const PLACEHOLDER = 'Digite seu email';

export default function PlaceholderScreen() {
  const [nativeValue, setNativeValue] = useState('');
  const [paperValue, setPaperValue] = useState('');

  return (
    <TestLayout
      interaction="Placeholder como label"
      description="O leitor deve anunciar o conteúdo do placeholder como descrição do campo quando ele está vazio."
      expected={`Ao focar o campo vazio, o leitor anuncia "${PLACEHOLDER}" como label.`}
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
          placeholder={PLACEHOLDER}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={paperValue}
          onChangeText={setPaperValue}
          placeholder={PLACEHOLDER}
        />
      </View>
    </TestLayout>
  );
}

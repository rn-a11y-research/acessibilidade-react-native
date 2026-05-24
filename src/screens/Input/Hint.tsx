import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const LABEL = 'Email';
const HINT = 'Digite um endereço de email válido';
const PLACEHOLDER = 'email@exemplo.com';

export default function HintScreen() {
  const [nativeValue, setNativeValue] = useState('');
  const [paperValue, setPaperValue] = useState('');

  return (
    <TestLayout
      interaction="Leitura de hint"
      description="Aplica accessibilityHint. O leitor de tela deve anunciar o hint como uma descrição adicional do campo, geralmente após o placeholder e o valor (se presente)."
      expected={`Leitor anuncia valor, role "caixa de edição", após pausa "${HINT}".`}
      origin="accessibilityHint"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          placeholderTextColor={'black'}
          value={nativeValue}
          onChangeText={setNativeValue}
          placeholder={PLACEHOLDER}
          accessibilityLabel={LABEL}
          accessibilityHint={HINT}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          value={paperValue}
          onChangeText={setPaperValue}
          placeholder={PLACEHOLDER}
          accessibilityLabel={LABEL}
          accessibilityHint={HINT}
        />
      </View>
    </TestLayout>
  );
}

import { Text, TextInput, View } from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';

import { TestLayout } from '../_components/TestLayout';
import { inputStyles as styles } from './_styles';

const LABEL = 'Email';

export default function LabelScreen() {
  return (
    <TestLayout
      interaction="Anúncio do campo"
      description="O leitor foca o campo, anuncia o label e indica que é um campo de edição. Ele só irá anunciar o accessibilityLabel quando não possuir placeholder e o campo estiver vazio."
      expected={`Ao focar, o leitor anuncia "${LABEL}" + role (caixa de edição).`}
      origin="accessibilityLabel"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <TextInput
          style={styles.nativeInput}
          accessibilityLabel={LABEL}
          secureTextEntry={false}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperTextInput
          mode="outlined"
          accessibilityLabel={LABEL}
          secureTextEntry={true}
        />
      </View>
    </TestLayout>
  );
}

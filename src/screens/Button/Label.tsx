import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL = 'Salvar';

export default function LabelScreen() {
  return (
    <TestLayout
      interaction="Anúncio do rótulo e função"
      description={'Aplica accessibilityLabel + accessibilityRole="button". '}
      expected={`O leitor anuncia "${LABEL}, botão".`}
      origin={'accessibilityLabel + accessibilityRole="button"'}
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={LABEL}
          onPress={() => {}}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressablePressed,
          ]}
        >
          <Text style={styles.pressableText}>{LABEL}</Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperButton
          mode="contained"
          buttonColor={palette.black}
          accessibilityLabel={LABEL}
          onPress={() => {}}
        >
          {LABEL}
        </PaperButton>
      </View>
    </TestLayout>
  );
}

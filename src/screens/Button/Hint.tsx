import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL = 'Excluir item';
const HINT = 'Remove permanentemente o item da lista';

export default function HintScreen() {
  return (
    <TestLayout
      interaction="Leitura de hint de ação"
      description={
        'Aplica accessibilityHint para descrever o resultado da ação.'
      }
      expected={`O leitor anuncia "${LABEL}, botão" e "${HINT}".`}
      origin="accessibilityHint"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityHint={HINT}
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
          accessibilityRole="button"
          accessibilityHint={HINT}
          onPress={() => {}}
        >
          {LABEL}
        </PaperButton>
      </View>
    </TestLayout>
  );
}

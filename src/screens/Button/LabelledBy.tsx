import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const QUESTION = 'Excluir esta conta permanentemente?';
const QUESTION_ID_NATIVE = 'confirmDeleteNative';
const QUESTION_ID_PAPER = 'confirmDeletePaper';

export default function LabelledByScreen() {
  return (
    <TestLayout
      interaction="Associação a label externo"
      description={
        'Aplica accessibilityLabelledBy referenciando o nativeID de outro elemento (a pergunta). Constrói o anúncio combinando o conteúdo do elemento referenciado com o label do botão.'
      }
      expected={`Ao focar "Sim": Anuncia "Sim, ${QUESTION}, botão". Ao focar "Não": "Não, ${QUESTION}, botão".`}
      origin="accessibilityLabelledBy"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Text nativeID={QUESTION_ID_NATIVE} style={styles.question}>
          {QUESTION}
        </Text>
        <View style={styles.inlineRow}>
          <Pressable
            accessibilityLabel="Sim"
            accessibilityRole="button"
            accessibilityLabelledBy={QUESTION_ID_NATIVE}
            onPress={() => {}}
            style={({ pressed }) => [
              styles.pressable,
              pressed && styles.pressablePressed,
            ]}
          >
            <Text style={styles.pressableText}>Sim</Text>
          </Pressable>
          <Pressable
            accessibilityLabel="Não"
            accessibilityRole="button"
            accessibilityLabelledBy={QUESTION_ID_NATIVE}
            onPress={() => {}}
            style={({ pressed }) => [
              styles.pressable,
              pressed && styles.pressablePressed,
              { backgroundColor: palette.grey500 },
            ]}
          >
            <Text style={styles.pressableText}>Não</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <Text nativeID={QUESTION_ID_PAPER} style={styles.question}>
          {QUESTION}
        </Text>
        <View style={styles.inlineRow}>
          <PaperButton
            mode="contained"
            buttonColor={palette.black}
            accessibilityLabel="Sim"
            accessibilityRole="button"
            accessibilityLabelledBy={QUESTION_ID_PAPER}
            onPress={() => {}}
          >
            Sim
          </PaperButton>
          <PaperButton
            mode="outlined"
            textColor={palette.black}
            accessibilityLabel="Não"
            accessibilityRole="button"
            accessibilityLabelledBy={QUESTION_ID_PAPER}
            onPress={() => {}}
          >
            Não
          </PaperButton>
        </View>
      </View>
    </TestLayout>
  );
}

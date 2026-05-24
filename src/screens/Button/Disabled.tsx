import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL = 'Enviar';

export default function DisabledScreen() {
  return (
    <TestLayout
      interaction="Anúncio de estado desabilitado"
      description={
        'O leitor anuncia "desabilitado" após o rótulo e o sistema bloqueia o duplo toque.'
      }
      expected={`O leitor anuncia "${LABEL}, botão, desativado". Duplo toque não dispara onPress.`}
      origin="accessibilityState={{ disabled: true }} + disabled={true}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          disabled={true}
          onPress={() => {}}
          style={[styles.pressable, styles.pressableDisabled]}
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
          accessibilityState={{ disabled: true }}
          disabled={true}
          onPress={() => {}}
        >
          {LABEL}
        </PaperButton>
      </View>
    </TestLayout>
  );
}

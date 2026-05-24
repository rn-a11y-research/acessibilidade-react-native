import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL_OFF = 'Curtir';
const LABEL_ON = 'Curtido';

export default function ToggleScreen() {
  const [nativeChecked, setNativeChecked] = useState(false);
  const [paperChecked, setPaperChecked] = useState(false);

  return (
    <TestLayout
      interaction="Botão toggle (on/off)"
      description={
        'O leitor anuncia o papel "togglebutton" e o estado "ativado/desativado".'
      }
      expected={`Estado off: leitor anuncia "${LABEL_OFF}, desativado". Estado on: "${LABEL_ON}, ativado".`}
      origin={
        'accessibilityRole="togglebutton" + accessibilityState={{ checked: true }}'
      }
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={nativeChecked ? LABEL_ON : LABEL_OFF}
          accessibilityRole="togglebutton"
          accessibilityState={{ checked: nativeChecked }}
          onPress={() => setNativeChecked(!nativeChecked)}
          style={({ pressed }) => [
            styles.pressable,
            {
              backgroundColor: nativeChecked ? palette.black : palette.white,
            },
            pressed && styles.pressablePressed,
          ]}
        >
          <Text
            style={[
              styles.pressableText,
              { color: nativeChecked ? palette.white : palette.black },
            ]}
          >
            {nativeChecked ? `${LABEL_ON}` : `${LABEL_OFF}`}
          </Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperButton
          mode={paperChecked ? 'contained' : 'outlined'}
          buttonColor={paperChecked ? palette.black : palette.white}
          textColor={paperChecked ? palette.white : palette.black}
          accessibilityLabel={paperChecked ? LABEL_ON : LABEL_OFF}
          accessibilityRole="togglebutton"
          accessibilityState={{ checked: paperChecked }}
          onPress={() => setPaperChecked(!paperChecked)}
        >
          {paperChecked ? `${LABEL_ON}` : `${LABEL_OFF}`}
        </PaperButton>
      </View>
    </TestLayout>
  );
}

import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL = 'Salvar';
const BUSY_LABEL = 'Aguarde...';
const DELAY_MS = 6000;

export default function BusyScreen() {
  const [nativeBusy, setNativeBusy] = useState(false);
  const [paperBusy, setPaperBusy] = useState(false);

  const trigger = (setter: (v: boolean) => void) => {
    setter(true);
    setTimeout(() => setter(false), DELAY_MS);
  };

  return (
    <TestLayout
      interaction='Anúncio de estado "ocupado"'
      description={
        'Ao tocar no botão, ele entra em estado ocupado por 6 segundos. O leitor deve anunciar "ocupado" ou "carregando" sinalizando que o usuário precisa aguardar.'
      }
      expected={`Após tocar o botão, o leitor anuncia "${LABEL}, ocupado" (ou similar). Toque novamente enquanto em estado ocupado não deve repetir a ação.`}
      origin="accessibilityState={{ busy: true }}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityState={{ busy: nativeBusy }}
          onPress={() => !nativeBusy && trigger(setNativeBusy)}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressablePressed,
            nativeBusy && styles.pressableDisabled,
          ]}
        >
          <Text style={styles.pressableText}>
            {nativeBusy ? BUSY_LABEL : LABEL}
          </Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperButton
          mode="contained"
          buttonColor={palette.black}
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityState={{ busy: paperBusy }}
          onPress={() => !paperBusy && trigger(setPaperBusy)}
        >
          {paperBusy ? BUSY_LABEL : LABEL}
        </PaperButton>
      </View>
    </TestLayout>
  );
}

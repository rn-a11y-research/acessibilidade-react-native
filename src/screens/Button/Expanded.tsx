import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

const LABEL = 'Detalhes do produto';
const PANEL_TEXT =
  'Conteúdo expandido. Aqui apareceriam informações adicionais quando o usuário pede para ver mais detalhes.';

export default function ExpandedScreen() {
  const [nativeExpanded, setNativeExpanded] = useState(false);
  const [paperExpanded, setPaperExpanded] = useState(false);

  return (
    <TestLayout
      interaction='Anúncio de estado "expandido/recolhido"'
      description={
        'O leitor deve anunciar "expandido" ou "recolhido" conforme o estado atual.'
      }
      expected={`Quando recolhido: "${LABEL}, botão, recolhido". Quando expandido: "${LABEL}, botão, expandido".`}
      origin="accessibilityState={{ expanded: true }}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <Pressable
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityState={{ expanded: nativeExpanded }}
          onPress={() => setNativeExpanded(!nativeExpanded)}
          style={({ pressed }) => [
            styles.pressable,
            pressed && styles.pressablePressed,
          ]}
        >
          <Text style={styles.pressableText}>
            {LABEL} {nativeExpanded ? '▲' : '▼'}
          </Text>
        </Pressable>
        {nativeExpanded ? (
          <View style={styles.panel}>
            <Text style={styles.panelText}>{PANEL_TEXT}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperButton
          mode="contained"
          buttonColor={palette.black}
          accessibilityLabel={LABEL}
          accessibilityRole="button"
          accessibilityState={{ expanded: paperExpanded }}
          onPress={() => setPaperExpanded(!paperExpanded)}
        >
          {LABEL} {paperExpanded ? '▲' : '▼'}
        </PaperButton>
        {paperExpanded ? (
          <View style={styles.panel}>
            <Text style={styles.panelText}>{PANEL_TEXT}</Text>
          </View>
        ) : null}
      </View>
    </TestLayout>
  );
}

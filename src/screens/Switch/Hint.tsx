import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Switch as PaperSwitch } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { switchStyles as styles, THUMB_COLOR, TRACK_COLOR } from './_styles';

const LABEL = 'Modo escuro';
const HINT = 'Aplica o tema escuro a todo o aplicativo';

export default function HintScreen() {
  const [nativeValue, setNativeValue] = useState(false);
  const [paperValue, setPaperValue] = useState(false);

  return (
    <TestLayout
      interaction="Leitura de hint"
      description="Lê a dica após o estado atual, rótulo e a função "
      expected={`Anuncia desativado, "${LABEL}, interruptor" a dica "${HINT}".`}
      origin="accessibilityHint"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{LABEL}</Text>
          <Switch
            accessibilityLabel={LABEL}
            accessibilityHint={HINT}
            value={nativeValue}
            onValueChange={setNativeValue}
            trackColor={TRACK_COLOR}
            thumbColor={THUMB_COLOR}
          />
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{LABEL}</Text>
          <PaperSwitch
            accessibilityLabel={LABEL}
            accessibilityHint={HINT}
            value={paperValue}
            onValueChange={setPaperValue}
            color={palette.black}
          />
        </View>
      </View>
    </TestLayout>
  );
}

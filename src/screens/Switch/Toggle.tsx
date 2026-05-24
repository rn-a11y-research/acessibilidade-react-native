import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Switch as PaperSwitch } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { switchStyles as styles, THUMB_COLOR, TRACK_COLOR } from './_styles';

const LABEL = 'Bluetooth';

export default function ToggleScreen() {
  const [nativeValue, setNativeValue] = useState(false);
  const [paperValue, setPaperValue] = useState(false);

  return (
    <TestLayout
      interaction="Funcionalidade e anúncio de mudança"
      description="Anuncia quando o estado é atualizado."
      expected="O leitor anuncia o estado atualizado (ativado/desativado) ao interagir com o switch."
      origin="Comportamento nativo do leitor + onValueChange"
      type="Nativo"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{LABEL}</Text>
          <Switch
            accessibilityLabel={LABEL}
            value={nativeValue}
            onValueChange={setNativeValue}
            trackColor={TRACK_COLOR}
            thumbColor={THUMB_COLOR}
          />
        </View>
        <Text style={styles.status}>
          Estado: {nativeValue ? 'ativado' : 'desativado'}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>{LABEL}</Text>
          <PaperSwitch
            accessibilityLabel={LABEL}
            value={paperValue}
            onValueChange={setPaperValue}
            color={palette.black}
          />
        </View>
        <Text style={styles.status}>
          Estado: {paperValue ? 'ativado' : 'desativado'}
        </Text>
      </View>
    </TestLayout>
  );
}

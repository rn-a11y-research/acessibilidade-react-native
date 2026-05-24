import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Switch as PaperSwitch } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { switchStyles as styles, THUMB_COLOR, TRACK_COLOR } from './_styles';

const LABEL = 'Notificações';

export default function AnnounceScreen() {
  const [nativeValue, setNativeValue] = useState(false);
  const [paperValue, setPaperValue] = useState(false);

  return (
    <TestLayout
      interaction="Foco e anúncio do campo "
      description="Anuncia o rótulo e depois a função e o estado atual "
      expected={`Ao focar com value=false: Anuncia "desativado, ${LABEL}, interruptor". Ao focar com value=true: "ativado, ${LABEL}, interruptor".`}
      origin="accessibilityLabel + value"
      type="Propriedade"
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
      </View>
    </TestLayout>
  );
}

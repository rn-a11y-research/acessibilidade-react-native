import { useState } from 'react';
import { Switch, Text, View } from 'react-native';
import { Switch as PaperSwitch } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { switchStyles as styles, THUMB_COLOR, TRACK_COLOR } from './_styles';

const LABEL = 'Notificações por push';

export default function DisabledScreen() {
  const [nativeValue, setNativeValue] = useState(true);
  const [paperValue, setPaperValue] = useState(true);

  return (
    <TestLayout
      interaction="Estado desabilitado"
      description='Anuncia "desativado" após o estado atual e o rótulo.'
      expected={`Leitor anuncia estado atual, ${LABEL}, interruptor "desativado".`}
      origin="disabled={true} (define state.disabled automaticamente)"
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
            disabled={true}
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
            disabled={true}
            color={palette.black}
          />
        </View>
      </View>
    </TestLayout>
  );
}

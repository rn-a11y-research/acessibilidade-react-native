import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Text as PaperText } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';

const INITIAL_STATUS = 'Aguardando atualização...';
const UPDATED_STATUS = 'Status atualizado com sucesso!';
const DELAY_MS = 5000;

export default function LiveRegionScreen() {
  const [nativeStatus, setNativeStatus] = useState(INITIAL_STATUS);
  const [nativeRunning, setNativeRunning] = useState(false);

  const [paperStatus, setPaperStatus] = useState(INITIAL_STATUS);
  const [paperRunning, setPaperRunning] = useState(false);

  useEffect(() => {
    if (!nativeRunning) return;
    const t = setTimeout(() => {
      setNativeStatus(UPDATED_STATUS);
      setNativeRunning(false);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [nativeRunning]);

  useEffect(() => {
    if (!paperRunning) return;
    const t = setTimeout(() => {
      setPaperStatus(UPDATED_STATUS);
      setPaperRunning(false);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [paperRunning]);

  const startNative = () => {
    setNativeStatus(INITIAL_STATUS);
    setNativeRunning(true);
  };

  const startPaper = () => {
    setPaperStatus(INITIAL_STATUS);
    setPaperRunning(true);
  };

  return (
    <TestLayout
      interaction="Anúncio de mudança dinâmica de texto"
      description={
        'Aplica accessibilityLiveRegion="polite" ao Text. Após tocar em "Iniciar teste", o conteúdo do componente será atualizado automaticamente em 5 segundos.'
      }
      expected="O leitor anuncia a mudança do conteúdo do Text automaticamente, sem que o usuário precise navegar até o elemento."
      origin={'accessibilityLiveRegion="polite"'}
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Text style={styles.status} accessibilityLiveRegion="polite">
          {nativeStatus} Nativo
        </Text>
        <Pressable
          onPress={startNative}
          disabled={nativeRunning}
          accessibilityRole="button"
          accessibilityLabel={
            nativeRunning ? 'Aguardando atualização' : 'Iniciar teste nativo'
          }
          style={({ pressed }) => [
            styles.trigger,
            pressed && styles.triggerPressed,
            nativeRunning && styles.triggerDisabled,
          ]}
        >
          <Text style={styles.triggerLabel}>
            {nativeRunning ? 'Aguarde 5 segundos...' : 'Iniciar teste'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <PaperText style={styles.status} accessibilityLiveRegion="polite">
          {paperStatus} Paper
        </PaperText>
        <Pressable
          onPress={startPaper}
          disabled={paperRunning}
          accessibilityRole="button"
          accessibilityLabel={
            paperRunning ? 'Aguardando atualização' : 'Iniciar teste Paper'
          }
          style={({ pressed }) => [
            styles.trigger,
            pressed && styles.triggerPressed,
            paperRunning && styles.triggerDisabled,
          ]}
        >
          <Text style={styles.triggerLabel}>
            {paperRunning ? 'Aguarde 5 segundos...' : 'Iniciar teste'}
          </Text>
        </Pressable>
      </View>
    </TestLayout>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 6,
  },
  label: {
    color: palette.grey500,
    letterSpacing: 1,
  },
  status: {
    color: palette.black,
    fontSize: 18,
    fontWeight: '600',
  },
  trigger: {
    backgroundColor: palette.black,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  triggerPressed: {
    backgroundColor: palette.grey900,
  },
  triggerDisabled: {
    backgroundColor: palette.grey500,
  },
  triggerLabel: {
    color: palette.white,
    fontWeight: '600',
    fontSize: 15,
  },
});

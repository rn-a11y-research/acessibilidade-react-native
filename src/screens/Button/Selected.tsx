import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Button as PaperButton } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';
import { buttonStyles as styles } from './_styles';

type Option = 'lista' | 'grade' | 'mapa';
const OPTIONS: { value: Option; label: string }[] = [
  { value: 'lista', label: 'Lista' },
  { value: 'grade', label: 'Grade' },
  { value: 'mapa', label: 'Mapa' },
];

export default function SelectedScreen() {
  const [nativeSelected, setNativeSelected] = useState<Option>('lista');
  const [paperSelected, setPaperSelected] = useState<Option>('lista');

  return (
    <TestLayout
      interaction='Anúncio de estado "selecionado"'
      description={
        'O leitor deve anunciar "selecionado" no item ativo e a ausência do estado nos demais.'
      }
      expected="O leitor anuncia o label do botão + 'selecionado' apenas no botão ativo. Os outros são anunciados normalmente, sem o estado."
      origin="accessibilityState={{ selected: true }}"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo (Pressable)</Text>
        <View style={styles.inlineRow}>
          {OPTIONS.map(opt => {
            const isSelected = nativeSelected === opt.value;
            return (
              <Pressable
                key={opt.value}
                accessibilityLabel={opt.label}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setNativeSelected(opt.value)}
                style={[styles.segment, isSelected && styles.segmentSelected]}
              >
                <Text
                  style={[
                    styles.segmentText,
                    isSelected && styles.segmentTextSelected,
                  ]}
                >
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER</Text>
        <View style={styles.inlineRow}>
          {OPTIONS.map(opt => {
            const isSelected = paperSelected === opt.value;
            return (
              <PaperButton
                key={opt.value}
                mode={isSelected ? 'contained' : 'outlined'}
                buttonColor={isSelected ? palette.black : palette.white}
                textColor={isSelected ? palette.white : palette.black}
                accessibilityLabel={opt.label}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setPaperSelected(opt.value)}
              >
                {opt.label}
              </PaperButton>
            );
          })}
        </View>
      </View>
    </TestLayout>
  );
}

import { Image, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';

const SOURCE = { uri: 'https://reactnative.dev/img/tiny_logo.png' };
const SIZE = 64;
const ALT = 'Logo do React Native';

export default function AltScreen() {
  return (
    <TestLayout
      interaction="Leitura da descrição via prop alt"
      description="A prop alt marca a imagem como acessível automaticamente (sem precisar de accessible={true}) e fornece a descrição."
      expected={`O leitor de tela foca a imagem e anuncia "${ALT}".`}
      origin="alt (Image-specific)"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Image source={SOURCE} style={styles.image} alt={ALT} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER (Avatar.Image)</Text>
        {/* @ts-expect-error alt não é prop tipada em Avatar.Image — o teste valida o comportamento em runtime */}
        <Avatar.Image source={SOURCE} size={SIZE} alt={ALT} />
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
  image: {
    width: SIZE,
    height: SIZE,
  },
});

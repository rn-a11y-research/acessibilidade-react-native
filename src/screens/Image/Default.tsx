import { Image, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';

const SOURCE = { uri: 'https://reactnative.dev/img/tiny_logo.png' };
const SIZE = 64;

export default function DefaultScreen() {
  return (
    <TestLayout
      interaction="Imagem decorativa por padrão"
      description="Sem nenhuma prop de acessibilidade, o leitor de tela deve pular a imagem completamente."
      expected="O leitor não foca a imagem e não anuncia nada ao varrer a tela."
      origin="Comportamento nativo padrão da Image"
      type="Nativo"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Image source={SOURCE} style={styles.image} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER (Avatar.Image)</Text>
        <Avatar.Image source={SOURCE} size={SIZE} />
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

import { Image, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'react-native-paper';

import { palette } from '../../theme';
import { TestLayout } from '../_components/TestLayout';

const SOURCE = { uri: 'https://reactnative.dev/img/tiny_logo.png' };
const SIZE = 64;
const LABEL = 'Logo do React Native';

export default function LabelScreen() {
  return (
    <TestLayout
      interaction="Leitura da descrição da imagem"
      description="Aplica accessible={true} e accessibilityLabel para que o leitor anuncie a descrição textual da imagem. Sem accessible={true}, a Image continuaria não focável por padrão."
      expected={`O leitor foca a imagem e anuncia "${LABEL}" seguido do papel "Imagem".`}
      origin="accessible={true} + accessibilityLabel"
      type="Propriedade"
    >
      <View style={styles.row}>
        <Text style={styles.label}>React Native Nativo</Text>
        <Image
          source={SOURCE}
          style={styles.image}
          accessible={true}
          accessibilityLabel={LABEL}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>React Native PAPER (Avatar.Image)</Text>
        <Avatar.Image
          source={SOURCE}
          size={SIZE}
          accessible={true}
          accessibilityLabel={LABEL}
          accessibilityRole="image"
        />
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

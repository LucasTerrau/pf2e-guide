import { Slot } from 'expo-router';
import { View } from 'react-native';
import { colors } from '../../src/theme';

// NAVEGAÇÃO 4/4: Slot. Layout de passagem para o detalhe de classe.
export default function ClasseLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Slot />
    </View>
  );
}

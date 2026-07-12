import { Slot } from 'expo-router';
import { View } from 'react-native';
import { colors } from '../../src/theme';

export default function ClasseLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Slot />
    </View>
  );
}

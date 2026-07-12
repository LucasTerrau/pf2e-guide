import { Slot } from 'expo-router';
import { View } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';

export default function CenarioLayout() {
  const { colors } = useSettings();
  return <View style={{ flex: 1, backgroundColor: colors.bg }}><Slot /></View>;
}

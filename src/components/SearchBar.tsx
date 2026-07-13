import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { radius, spacing, font } from '../theme';

// Campo de entrada de pesquisa (RF-03 / requisito: 1 TextInput para pesquisar).
type Props = {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChangeText, placeholder }: Props) {
  const { colors } = useSettings();
  return (
    <View style={[styles.wrap, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <Text style={{ color: colors.gold, fontSize: font.size.md }}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Buscar classes, magias, condições...'}
        placeholderTextColor={colors.textFaint}
        style={[styles.input, { color: colors.text }]}
        accessibilityLabel="Campo de busca"
        autoCorrect={false}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 46,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
  input: { flex: 1, fontSize: font.size.md, padding: 0 },
});

import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { font, spacing } from '../theme';

// Cabeçalho de seção com "prompt" terminal (> SEÇÃO), estética CLI.
export function SectionHeader({ children }: { children: string }) {
  const { colors } = useSettings();
  return (
    <View style={styles.wrap}>
      <Text style={[styles.prompt, { color: colors.goldDim }]}>{'> '}</Text>
      <Text style={[styles.text, { color: colors.textFaint }]}>{children.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xl, marginBottom: spacing.md },
  prompt: { fontFamily: font.mono, fontSize: font.size.sm },
  text: { fontFamily: font.mono, fontSize: font.size.xs, letterSpacing: 1.5, fontWeight: '700' },
});

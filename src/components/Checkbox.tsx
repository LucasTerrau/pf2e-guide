import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { font, spacing } from '../theme';

// Elemento de interface #5: Checkbox (componente). Ex.: "lembrar de mim" no login.
type Props = { label: string; checked: boolean; onChange: (v: boolean) => void };

export default function Checkbox({ label, checked, onChange }: Props) {
  const { colors } = useSettings();
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={styles.row}
    >
      <View
        style={[
          styles.box,
          { borderColor: checked ? colors.gold : colors.textFaint, backgroundColor: checked ? colors.gold : 'transparent' },
        ]}
      >
        {checked && <Text style={[styles.check, { color: colors.bg }]}>✓</Text>}
      </View>
      <Text style={[styles.label, { color: colors.textMuted }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  box: { width: 20, height: 20, borderRadius: 5, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  check: { fontSize: 13, fontWeight: '900', lineHeight: 15 },
  label: { fontSize: font.size.sm },
});

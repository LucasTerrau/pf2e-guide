import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Modal } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { radius, spacing, font } from '../theme';

// Elemento de interface #3: Dropdown (componente).
type Props<T extends string> = {
  label?: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
};

export default function Dropdown<T extends string>({ label, value, options, onChange }: Props<T>) {
  const { colors } = useSettings();
  const [open, setOpen] = useState(false);

  return (
    <View>
      {!!label && <Text style={[styles.label, { color: colors.textFaint }]}>{label}</Text>}
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label ?? 'Filtro'}: ${value}. Toque para mudar`}
        style={[styles.field, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      >
        <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
        <Text style={{ color: colors.gold, fontSize: font.size.md }}>▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={[styles.menu, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            {options.map((opt) => {
              const active = opt === value;
              return (
                <Pressable
                  key={opt}
                  onPress={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  accessibilityRole="menuitem"
                  style={[styles.item, active && { backgroundColor: colors.goldSoft }]}
                >
                  <Text style={{ color: active ? colors.gold : colors.text, fontSize: font.size.md }}>
                    {opt}
                  </Text>
                  {active && <Text style={{ color: colors.gold }}>✓</Text>}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: font.size.xs, marginBottom: spacing.xs, letterSpacing: 1 },
  field: {
    height: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: { fontSize: font.size.md },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: spacing.xl },
  menu: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  item: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

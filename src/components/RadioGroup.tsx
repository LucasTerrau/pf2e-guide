import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { radius, spacing, font } from '../theme';

// Elemento de interface #4: Radio buttons (componente).
// Usado na tela de login para escolher o perfil (Game Master / Jogador).
export type RadioOption<T extends string> = { value: T; label: string; icon?: string };

type Props<T extends string> = {
  options: RadioOption<T>[];
  value: T;
  onChange: (v: T) => void;
};

export default function RadioGroup<T extends string>({ options, value, onChange }: Props<T>) {
  const { colors } = useSettings();
  return (
    <View style={styles.row}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            accessibilityLabel={opt.label}
            style={[
              styles.opt,
              {
                borderColor: active ? colors.gold : colors.cardBorder,
                backgroundColor: active ? colors.goldSoft : colors.card,
              },
            ]}
          >
            <View style={[styles.dot, { borderColor: active ? colors.gold : colors.textFaint }]}>
              {active && <View style={[styles.dotFill, { backgroundColor: colors.gold }]} />}
            </View>
            {!!opt.icon && <Text style={styles.icon}>{opt.icon}</Text>}
            <Text style={[styles.label, { color: active ? colors.gold : colors.text }]}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  opt: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  dotFill: { width: 8, height: 8, borderRadius: 4 },
  icon: { fontSize: 18 },
  label: { fontSize: font.size.sm, fontWeight: '600' },
});

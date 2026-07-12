import React, { useEffect, useRef } from 'react';
import { Pressable, Animated, Text, View, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { font, spacing } from '../theme';

// Elemento de interface #6: Toggle/switch (componente).
// Também demonstra AnimatedView: o "polegar" desliza animado.
type Props = { label: string; value: boolean; onChange: () => void };

export default function Toggle({ label, value, onChange }: Props) {
  const { colors, reduzirMovimento } = useSettings();
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    if (reduzirMovimento) {
      anim.setValue(value ? 1 : 0);
      return;
    }
    Animated.timing(anim, { toValue: value ? 1 : 0, duration: 160, useNativeDriver: false }).start();
  }, [value, reduzirMovimento]);

  const left = anim.interpolate({ inputRange: [0, 1], outputRange: [2, 22] });

  return (
    <View style={styles.row}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <Pressable
        onPress={onChange}
        accessibilityRole="switch"
        accessibilityState={{ checked: value }}
        accessibilityLabel={label}
        style={[styles.track, { backgroundColor: value ? colors.gold : colors.cardBorder }]}
      >
        <Animated.View style={[styles.thumb, { left, backgroundColor: value ? colors.bg : colors.textMuted }]} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.sm },
  label: { fontSize: font.size.md, flex: 1, paddingRight: spacing.md },
  track: { width: 44, height: 24, borderRadius: 12, justifyContent: 'center' },
  thumb: { width: 20, height: 20, borderRadius: 10, position: 'absolute' },
});

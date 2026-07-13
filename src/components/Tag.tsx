import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSettings } from '../context/SettingsContext';
import { radius, font } from '../theme';

// mapeia rótulos a cores da paleta (nunca depender só de cor: sempre há o texto)
const palette: Record<string, 'green' | 'blue' | 'purple' | 'red' | 'gold'> = {
  Comum: 'green', Divino: 'green', Cura: 'green', Suporte: 'green', Habilidoso: 'green',
  Percepção: 'blue', Arcano: 'blue', Movimento: 'blue', Defesa: 'blue', Destreza: 'blue', Utilidade: 'blue',
  Magia: 'purple', Oculto: 'purple', Inteligência: 'purple', Ilusão: 'purple', Espontâneo: 'purple',
  Combate: 'red', Fogo: 'red', Fúria: 'red', Alta: 'red', Furtivo: 'red', Área: 'red',
};

export function Tag({ label }: { label: string }) {
  const { colors } = useSettings();
  const key = palette[label] ?? 'gold';
  const map = {
    green: [colors.greenSoft, colors.green],
    blue: [colors.blueSoft, colors.blue],
    purple: [colors.purpleSoft, colors.purple],
    red: [colors.redSoft, colors.red],
    gold: [colors.amberSoft, colors.gold],
  } as const;
  const [bg, fg] = map[key];
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[styles.tagText, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: radius.sm },
  tagText: { fontSize: font.size.xs, fontWeight: '600' },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useSettings } from '../src/context/SettingsContext';
import Button from '../src/components/Button';
import { spacing, font } from '../src/theme';

export default function NotFound() {
  const router = useRouter();
  const { colors } = useSettings();
  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <Stack.Screen options={{ title: 'Não encontrada' }} />
      <Text style={styles.ghost}>👻</Text>
      <Text style={[styles.title, { color: colors.gold }]}>Página não encontrada</Text>
      <Text style={[styles.body, { color: colors.textMuted }]}>
        O item que você procura pode ter caído nos planos externos desta aventura.
      </Text>
      <Button label="Voltar ao início" onPress={() => router.replace('/(drawer)/(tabs)')} style={{ marginTop: spacing.xl, minWidth: 200 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  ghost: { fontSize: 64, marginBottom: spacing.lg },
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', textAlign: 'center' },
  body: { fontSize: font.size.md, textAlign: 'center', lineHeight: 22, marginTop: spacing.md, maxWidth: 300 },
});

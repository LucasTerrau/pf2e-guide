import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../src/context/AuthContext';
import { useSettings } from '../../src/context/SettingsContext';
import Checkbox from '../../src/components/Checkbox';
import { radius, spacing, font } from '../../src/theme';

type Checklist = { sessionZero: boolean; encounter: boolean; safety: boolean };
const EMPTY: Checklist = { sessionZero: false, encounter: false, safety: false };

export default function PainelMestre() {
  const { user } = useAuth();
  const { colors } = useSettings();
  const [checklist, setChecklist] = useState<Checklist>(EMPTY);
  const [ready, setReady] = useState(false);
  const key = `@pf2e/gm-checklist:${user?.uid ?? 'guest'}`;

  useEffect(() => {
    setReady(false);
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!raw) return setChecklist(EMPTY);
        try {
          setChecklist({ ...EMPTY, ...JSON.parse(raw) });
        } catch {
          setChecklist(EMPTY);
        }
      })
      .finally(() => setReady(true));
  }, [key]);

  const toggle = (field: keyof Checklist) => (value: boolean) => {
    const next = { ...checklist, [field]: value };
    setChecklist(next);
    AsyncStorage.setItem(key, JSON.stringify(next));
  };

  if (user?.perfil !== 'gm') return <Redirect href="/(drawer)/(tabs)" />;
  if (!ready) return null;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
      <Text style={[styles.title, { color: colors.gold }]}>Painel do Mestre</Text>
      <Text style={[styles.body, { color: colors.textMuted }]}>Esta página só aparece para usuários do perfil Game Master, demonstrando funções diferentes por tipo de usuário.</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Text style={[styles.cardTitle, { color: colors.gold }]}>Checklist de preparação</Text>
        <Checkbox label="Contrato e sessão zero revisados" checked={checklist.sessionZero} onChange={toggle('sessionZero')} />
        <View style={{ height: spacing.md }} />
        <Checkbox label="Encontro conferido pelo orçamento de XP" checked={checklist.encounter} onChange={toggle('encounter')} />
        <View style={{ height: spacing.md }} />
        <Checkbox label="Ferramentas de segurança combinadas" checked={checklist.safety} onChange={toggle('safety')} />
      </View>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Text style={[styles.cardTitle, { color: colors.gold }]}>Princípio editorial</Text>
        <Text style={[styles.body, { color: colors.textMuted }]}>Prepare situações, objetivos e consequências. Evite transformar o aplicativo em uma wiki ou em um roteiro rígido de sessão.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800' },
  body: { fontSize: font.size.sm, lineHeight: 21, marginTop: spacing.sm },
  card: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginTop: spacing.lg },
  cardTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800', marginBottom: spacing.md },
});

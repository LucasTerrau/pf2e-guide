import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRouter } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../../src/context/AuthContext';
import { useFavorites } from '../../../src/context/FavoritesContext';
import { useLearning } from '../../../src/context/LearningContext';
import { useSettings } from '../../../src/context/SettingsContext';
import { lessons } from '../../../src/data/lessons';
import { dicaDoDia } from '../../../src/data/tips';
import { SectionHeader } from '../../../src/components/Section';
import { radius, spacing, font } from '../../../src/theme';

const QUICK = [
  { label: 'Continuar aprendendo', icon: 'terminal-outline', route: '/(drawer)/(tabs)/aprender' },
  { label: 'Catálogo de regras', icon: 'albums-outline', route: '/(drawer)/(tabs)/classes' },
  { label: 'Pesquisar regras', icon: 'search-outline', route: '/(drawer)/(tabs)/buscar' },
  { label: 'Minhas anotações', icon: 'document-text-outline', route: '/(drawer)/(tabs)/favoritos' },
] as const;

export default function Home() {
  const router = useRouter();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors, reduzirMovimento } = useSettings();
  const { user } = useAuth();
  const { notes } = useFavorites();
  const { xp, level, progress, completedCount, isCompleted, isUnlocked } = useLearning();
  const nextLesson = lessons.find((lesson) => isUnlocked(lesson.id) && !isCompleted(lesson.id));
  const progressAnim = useRef(new Animated.Value(reduzirMovimento ? progress : 0)).current;

  useEffect(() => {
    if (reduzirMovimento) return progressAnim.setValue(progress);
    Animated.timing(progressAnim, { toValue: progress, duration: 650, useNativeDriver: false }).start();
  }, [progress, progressAnim, reduzirMovimento]);

  const width = progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderColor: colors.goldDim }]}>
        <View style={{ width: 28 }} />
        <Text style={[styles.brand, { color: colors.gold }]}>PF2E Guide</Text>
        <Pressable onPress={() => navigation.dispatch(DrawerActions.openDrawer())} accessibilityRole="button" accessibilityLabel="Abrir menu" hitSlop={10}><Ionicons name="menu" size={26} color={colors.gold} /></Pressable>
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Text style={[styles.welcome, { color: colors.textMuted }]}>Sessão iniciada como</Text>
        <Text style={[styles.name, { color: colors.gold }]}>{user?.nome ?? 'Aventureiro'}</Text>
        <View style={styles.badges}>
          <View style={[styles.roleBadge, { borderColor: colors.goldDim }]}><Ionicons name={user?.perfil === 'gm' ? 'moon' : 'sunny'} size={12} color={colors.gold} /><Text style={[styles.roleText, { color: colors.gold }]}>{user?.perfil === 'gm' ? 'Game Master' : 'Jogador'}</Text></View>
        </View>

        <SectionHeader>Progresso de aprendizado</SectionHeader>
        <View style={[styles.progressCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <View style={styles.progressTop}><View><Text style={[styles.small, { color: colors.textFaint }]}>NÍVEL DE SISTEMA</Text><Text style={[styles.level, { color: colors.gold }]}>{level}</Text></View><View style={{ alignItems: 'flex-end' }}><Text style={[styles.small, { color: colors.textFaint }]}>XP</Text><Text style={[styles.level, { color: colors.gold }]}>{xp}</Text></View></View>
          <View style={[styles.track, { backgroundColor: colors.cardBorder }]}><Animated.View style={[styles.fill, { backgroundColor: colors.gold, width }]} /></View>
          <Text style={[styles.progressText, { color: colors.textMuted }]}>{completedCount}/{lessons.length} protocolos concluídos</Text>
          {nextLesson ? <Pressable onPress={() => router.push(`/licao/${nextLesson.id}`)} style={[styles.next, { borderColor: colors.goldDim, backgroundColor: colors.goldSoft }]}><View style={{ flex: 1 }}><Text style={[styles.nextLabel, { color: colors.goldDim }]}>PRÓXIMA LIÇÃO</Text><Text style={[styles.nextTitle, { color: colors.gold }]}>{nextLesson.title}</Text></View><Ionicons name="play" size={18} color={colors.gold} /></Pressable> : <Text style={[styles.done, { color: colors.green }]}>✓ Trilha introdutória concluída</Text>}
        </View>

        <SectionHeader>Acesso rápido</SectionHeader>
        <View style={styles.grid}>{QUICK.map((item) => <Pressable key={item.label} onPress={() => router.push(item.route)} accessibilityRole="button" style={[styles.quick, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><Ionicons name={item.icon} size={24} color={colors.gold} /><Text style={[styles.quickLabel, { color: colors.text }]}>{item.label}</Text></Pressable>)}</View>

        <SectionHeader>Banco pessoal</SectionHeader>
        <Pressable onPress={() => router.push('/(drawer)/(tabs)/favoritos')} style={[styles.dataCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><Ionicons name="server-outline" size={25} color={colors.gold} /><View style={{ flex: 1 }}><Text style={[styles.dataTitle, { color: colors.text }]}>{notes.length} anotações cadastradas</Text><Text style={[styles.dataBody, { color: colors.textMuted }]}>CRUD com criação, leitura, edição, exclusão e pesquisa.</Text></View><Ionicons name="chevron-forward" size={18} color={colors.textFaint} /></Pressable>

        <SectionHeader>Dica do dia</SectionHeader>
        <View style={[styles.tip, { backgroundColor: colors.card, borderColor: colors.goldDim }]}><Text style={[styles.tipTitle, { color: colors.gold }]}>{dicaDoDia.titulo}</Text><Text style={[styles.tipBody, { color: colors.textMuted }]}>{dicaDoDia.resumo}</Text></View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1 },
  brand: { fontFamily: font.mono, fontSize: font.size.lg, fontWeight: '800' },
  welcome: { fontSize: font.size.sm, marginTop: spacing.md },
  name: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', marginTop: 2 },
  badges: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginTop: spacing.sm },
  roleBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 },
  roleText: { fontSize: font.size.xs, fontWeight: '700' },
  progressCard: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between' },
  small: { fontFamily: font.mono, fontSize: font.size.xs },
  level: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', marginTop: 2 },
  track: { height: 9, borderRadius: 999, overflow: 'hidden', marginTop: spacing.md },
  fill: { height: 9, borderRadius: 999 },
  progressText: { fontSize: font.size.xs, marginTop: spacing.sm },
  next: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.md },
  nextLabel: { fontFamily: font.mono, fontSize: font.size.xs },
  nextTitle: { fontFamily: font.mono, fontSize: font.size.sm, fontWeight: '800', marginTop: 3 },
  done: { fontFamily: font.mono, fontSize: font.size.sm, fontWeight: '800', marginTop: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  quick: { width: '47.8%', minHeight: 96, borderRadius: radius.lg, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, padding: spacing.md },
  quickLabel: { fontSize: font.size.sm, fontWeight: '600', textAlign: 'center' },
  dataCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg },
  dataTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800' },
  dataBody: { fontSize: font.size.xs, marginTop: 3 },
  tip: { borderRadius: radius.md, borderWidth: 1, borderLeftWidth: 3, padding: spacing.lg },
  tipTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700', marginBottom: spacing.sm },
  tipBody: { fontSize: font.size.sm, lineHeight: 20 },
});

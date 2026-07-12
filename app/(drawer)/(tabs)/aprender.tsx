import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { lessons } from '../../../src/data/lessons';
import { useLearning } from '../../../src/context/LearningContext';
import { useSettings } from '../../../src/context/SettingsContext';
import { radius, spacing, font } from '../../../src/theme';

export default function Aprender() {
  const router = useRouter();
  const { colors } = useSettings();
  const { xp, level, completedCount, totalCount, progress, isCompleted, isUnlocked } = useLearning();

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
      data={lessons}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          <Text style={[styles.title, { color: colors.gold }]}>Trilha de iniciação</Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>Complete as lições em ordem para desbloquear o próximo protocolo.</Text>
          <View style={[styles.status, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <View style={styles.statusRow}><Text style={[styles.statusLabel, { color: colors.textFaint }]}>NÍVEL</Text><Text style={[styles.statusValue, { color: colors.gold }]}>{level}</Text></View>
            <View style={styles.statusRow}><Text style={[styles.statusLabel, { color: colors.textFaint }]}>XP</Text><Text style={[styles.statusValue, { color: colors.gold }]}>{xp}</Text></View>
            <View style={styles.statusRow}><Text style={[styles.statusLabel, { color: colors.textFaint }]}>CONCLUÍDAS</Text><Text style={[styles.statusValue, { color: colors.gold }]}>{completedCount}/{totalCount}</Text></View>
            <View style={[styles.track, { backgroundColor: colors.cardBorder }]}><View style={[styles.fill, { backgroundColor: colors.gold, width: `${Math.round(progress * 100)}%` }]} /></View>
          </View>
        </View>
      }
      renderItem={({ item }) => {
        const completed = isCompleted(item.id);
        const unlocked = isUnlocked(item.id);
        return (
          <Pressable
            onPress={() => unlocked && router.push(`/licao/${item.id}`)}
            accessibilityRole="button"
            accessibilityState={{ disabled: !unlocked }}
            style={[styles.card, { backgroundColor: colors.card, borderColor: completed ? colors.green : unlocked ? colors.goldDim : colors.cardBorder, opacity: unlocked ? 1 : 0.55 }]}
          >
            <View style={styles.cardTop}>
              <Text style={[styles.order, { color: colors.goldDim }]}>#{String(item.order).padStart(2, '0')}</Text>
              <Ionicons name={completed ? 'checkmark-circle' : unlocked ? 'play-circle' : 'lock-closed'} size={23} color={completed ? colors.green : unlocked ? colors.gold : colors.textFaint} />
            </View>
            <Text style={[styles.cardTitle, { color: colors.text, marginTop: spacing.sm }]}>{item.title}</Text>
            <Text style={[styles.cardBody, { color: colors.textMuted }]}>{item.summary}</Text>
            <Text style={[styles.meta, { color: colors.textFaint }]}>{item.minutes} min · {item.xp} XP</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800' },
  subtitle: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.sm },
  status: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.lg },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xs },
  statusLabel: { fontFamily: font.mono, fontSize: font.size.xs },
  statusValue: { fontFamily: font.mono, fontSize: font.size.sm, fontWeight: '800' },
  track: { height: 8, borderRadius: 999, overflow: 'hidden', marginTop: spacing.sm },
  fill: { height: 8, borderRadius: 999 },
  card: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between' },
  order: { fontFamily: font.mono, fontSize: font.size.xs },
  cardTitle: { fontFamily: font.mono, fontSize: font.size.lg, fontWeight: '800' },
  cardBody: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.sm },
  meta: { fontFamily: font.mono, fontSize: font.size.xs, marginTop: spacing.md },
});

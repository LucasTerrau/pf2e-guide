import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getLesson } from '../../src/data/lessons';
import { getScenario } from '../../src/data/scenarios';
import { useLearning } from '../../src/context/LearningContext';
import { useSettings } from '../../src/context/SettingsContext';
import RadioGroup from '../../src/components/RadioGroup';
import Button from '../../src/components/Button';
import AppModal from '../../src/components/AppModal';
import { radius, spacing, font } from '../../src/theme';

export default function LicaoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id ?? '');
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { isCompleted, isUnlocked, completeLesson } = useLearning();
  const scenariosDaLicao = (lesson?.scenarioIds ?? []).map(getScenario).filter((s): s is NonNullable<typeof s> => !!s);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [error, setError] = useState('');

  if (!lesson) return <View style={[styles.center, { backgroundColor: colors.bg }]}><Text style={{ color: colors.textMuted }}>Lição não encontrada.</Text><Button label="Voltar" onPress={() => router.back()} style={{ marginTop: spacing.lg }} /></View>;
  if (!isUnlocked(lesson.id)) return <View style={[styles.center, { backgroundColor: colors.bg }]}><Ionicons name="lock-closed" size={44} color={colors.gold} /><Text style={[styles.lockTitle, { color: colors.gold }]}>Lição bloqueada</Text><Text style={[styles.lockBody, { color: colors.textMuted }]}>Conclua o protocolo anterior primeiro.</Text><Button label="Voltar à trilha" onPress={() => router.replace('/(drawer)/(tabs)/aprender')} style={{ marginTop: spacing.lg }} /></View>;

  const check = () => {
    if (!answer) return setError('Selecione uma resposta.');
    setError('');
    setResult(answer === lesson.question.answer ? 'correct' : 'wrong');
  };

  const finish = async () => {
    await completeLesson(lesson.id);
    setResult(null);
    router.replace('/(drawer)/(tabs)/aprender');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderColor: colors.cardBorder }]}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Voltar"><Ionicons name="arrow-back" size={24} color={colors.gold} /></Pressable>
        <Text style={[styles.headerTitle, { color: colors.gold }]}>PROTOCOLO #{String(lesson.order).padStart(2, '0')}</Text>
        <Ionicons name={isCompleted(lesson.id) ? 'checkmark-circle' : 'terminal'} size={24} color={isCompleted(lesson.id) ? colors.green : colors.gold} />
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 50 }}>
        <Text style={[styles.title, { color: colors.gold, marginTop: 0 }]}>{lesson.title}</Text>
        <Text style={[styles.objective, { color: colors.textMuted }]}>{lesson.objective}</Text>
        {lesson.sections.map((section, index) => (
          <View key={section.title} style={[styles.section, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
            <Text style={[styles.sectionIndex, { color: colors.goldDim }]}>{`0${index + 1}`}</Text>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            <Text style={[styles.sectionBody, { color: colors.textMuted }]}>{section.body}</Text>
            {!!section.example && <View style={[styles.example, { backgroundColor: colors.bgElevated, borderColor: colors.goldDim }]}><Text style={[styles.exampleLabel, { color: colors.gold }]}>EXEMPLO</Text><Text style={[styles.sectionBody, { color: colors.textMuted }]}>{section.example}</Text></View>}
          </View>
        ))}
        <Text style={[styles.quizTitle, { color: colors.text, marginTop: spacing.xl }]}>{lesson.question.prompt}</Text>
        <RadioGroup options={lesson.question.options} value={answer} onChange={setAnswer} />
        {!!error && <Text style={[styles.error, { color: colors.heart }]}>{error}</Text>}
        <Button label="Verificar resposta" onPress={check} style={{ marginTop: spacing.lg }} />

        {!!scenariosDaLicao.length && (
          <View style={{ marginTop: spacing.xl }}>
            <Text style={[styles.quizLabel, { color: colors.goldDim }]}>Praticar</Text>
            {scenariosDaLicao.map((scenario) => (
              <Pressable
                key={scenario.id}
                onPress={() => router.push(`/cenario/${scenario.id}`)}
                accessibilityRole="button"
                style={[styles.practiceRow, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
              >
                <Ionicons name={isCompleted(scenario.id) ? 'checkmark-circle' : 'flash-outline'} size={18} color={isCompleted(scenario.id) ? colors.green : colors.gold} />
                <Text style={[styles.practiceLabel, { color: colors.text }]}>{scenario.title}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
              </Pressable>
            ))}
          </View>
        )}

        <Text style={[styles.source, { color: colors.textFaint }]}>Fonte editorial: {lesson.source}</Text>
      </ScrollView>
      <AppModal
        visible={result !== null}
        title={result === 'correct' ? 'CHECK PASSED' : 'CHECK FAILED'}
        message={result === 'correct' ? `${lesson.question.explanation}\n\n+${lesson.xp} XP` : `${lesson.question.explanation}\n\nRevise a lição e tente novamente.`}
        confirmLabel={result === 'correct' ? 'Concluir lição' : 'Tentar novamente'}
        cancelLabel="Fechar"
        onCancel={() => setResult(null)}
        onConfirm={result === 'correct' ? finish : () => setResult(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1 },
  headerTitle: { fontFamily: font.mono, fontSize: font.size.sm, fontWeight: '800' },
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', marginTop: spacing.xs },
  objective: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.md, marginBottom: spacing.lg },
  section: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md },
  sectionIndex: { fontFamily: font.mono, fontSize: font.size.xs },
  sectionTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800', marginTop: spacing.xs },
  sectionBody: { fontSize: font.size.sm, lineHeight: 21, marginTop: spacing.sm },
  example: { borderRadius: radius.md, borderWidth: 1, borderLeftWidth: 3, padding: spacing.md, marginTop: spacing.md },
  exampleLabel: { fontFamily: font.mono, fontSize: font.size.xs, fontWeight: '800' },
  quizLabel: { fontFamily: font.mono, fontSize: font.size.xs, marginTop: spacing.xl },
  quizTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800', lineHeight: 22, marginVertical: spacing.md },
  error: { fontSize: font.size.sm, marginTop: spacing.md },
  source: { fontSize: font.size.xs, lineHeight: 18, marginTop: spacing.xl },
  practiceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.sm },
  practiceLabel: { flex: 1, fontSize: font.size.sm, fontWeight: '600' },
  lockTitle: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', marginTop: spacing.md },
  lockBody: { fontSize: font.size.sm, textAlign: 'center', marginTop: spacing.sm },
});

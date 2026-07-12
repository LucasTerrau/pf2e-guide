import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getScenario } from '../../src/data/scenarios';
import { useLearning } from '../../src/context/LearningContext';
import { useSettings } from '../../src/context/SettingsContext';
import Button from '../../src/components/Button';
import AppModal from '../../src/components/AppModal';
import { radius, spacing, font } from '../../src/theme';

export default function CenarioDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scenario = getScenario(id ?? '');
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { isCompleted, completeScenario } = useLearning();
  const [chosenId, setChosenId] = useState('');

  if (!scenario) {
    return (
      <View style={[styles.center, { backgroundColor: colors.bg }]}>
        <Text style={{ color: colors.textMuted }}>Cenário não encontrado.</Text>
        <Button label="Voltar" onPress={() => router.back()} style={{ marginTop: spacing.lg }} />
      </View>
    );
  }

  const chosen = scenario.choices.find((c) => c.id === chosenId);

  const finish = async () => {
    await completeScenario(scenario.id);
    setChosenId('');
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[styles.header, { paddingTop: insets.top + 8, borderColor: colors.cardBorder }]}>
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Voltar">
          <Ionicons name="arrow-back" size={24} color={colors.gold} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.gold }]}>{scenario.type.toUpperCase()}</Text>
        <Ionicons name={isCompleted(scenario.id) ? 'checkmark-circle' : 'flash'} size={24} color={isCompleted(scenario.id) ? colors.green : colors.gold} />
      </View>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 50 }}>
        <Text style={[styles.title, { color: colors.gold, marginTop: 0 }]}>{scenario.title}</Text>

        <View style={[styles.block, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
          <Text style={[styles.blockLabel, { color: colors.goldDim }]}>SETUP</Text>
          <Text style={[styles.blockBody, { color: colors.textMuted }]}>{scenario.setup}</Text>
          <Text style={[styles.blockLabel, { color: colors.goldDim, marginTop: spacing.md }]}>GOAL</Text>
          <Text style={[styles.blockBody, { color: colors.textMuted }]}>{scenario.goal}</Text>
          <Text style={[styles.blockLabel, { color: colors.goldDim, marginTop: spacing.md }]}>STATE</Text>
          {scenario.state.map((line) => (
            <Text key={line} style={[styles.stateLine, { color: colors.textMuted }]}>{`· ${line}`}</Text>
          ))}
        </View>

        <Text style={[styles.choicesLabel, { color: colors.goldDim }]}>Escolha uma opção</Text>
        {scenario.choices.map((choice) => (
          <Pressable
            key={choice.id}
            onPress={() => setChosenId(choice.id)}
            accessibilityRole="button"
            style={[styles.choice, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          >
            <Text style={[styles.choiceLabel, { color: colors.text }]}>{choice.label}</Text>
          </Pressable>
        ))}

        <Text style={[styles.source, { color: colors.textFaint }]}>Fonte editorial: {scenario.source}</Text>
      </ScrollView>
      <AppModal
        visible={!!chosen}
        title={chosen?.isBest ? 'MELHOR ESCOLHA' : 'ESCOLHA VÁLIDA'}
        message={chosen ? `${chosen.feedback}${chosen.isBest ? `\n\n+${scenario.xp} XP` : ''}` : ''}
        confirmLabel={chosen?.isBest ? 'Concluir cenário' : 'Tentar outra escolha'}
        cancelLabel="Fechar"
        onCancel={() => setChosenId('')}
        onConfirm={chosen?.isBest ? finish : () => setChosenId('')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1 },
  headerTitle: { fontFamily: font.mono, fontSize: font.size.sm, fontWeight: '800' },
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800', marginTop: spacing.xs, marginBottom: spacing.lg },
  block: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.lg },
  blockLabel: { fontFamily: font.mono, fontSize: font.size.xs, fontWeight: '800' },
  blockBody: { fontSize: font.size.sm, lineHeight: 21, marginTop: spacing.xs },
  stateLine: { fontSize: font.size.sm, lineHeight: 20, marginTop: 2 },
  choicesLabel: { fontFamily: font.mono, fontSize: font.size.xs, marginBottom: spacing.md },
  choice: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginBottom: spacing.sm },
  choiceLabel: { fontSize: font.size.sm, fontWeight: '600' },
  source: { fontSize: font.size.xs, lineHeight: 18, marginTop: spacing.xl },
});

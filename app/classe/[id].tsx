import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getClass } from '../../src/data/classes';
import { scenariosForClass } from '../../src/data/scenarios';
import { useSettings } from '../../src/context/SettingsContext';
import { useLearning } from '../../src/context/LearningContext';
import FavoriteHeart from '../../src/components/FavoriteHeart';
import Logo from '../../src/components/Logo';
import { Tag } from '../../src/components/Tag';
import { radius, spacing, font } from '../../src/theme';

function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  const { colors } = useSettings();
  return (
    <View style={{ marginTop: spacing.xl }}>
      <Text style={[styles.secTitle, { color: colors.gold, borderColor: colors.goldDim }]}>{titulo}</Text>
      {children}
    </View>
  );
}

export default function DetalheClasse() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { isCompleted } = useLearning();
  const cls = getClass(id!);
  const labs = cls ? scenariosForClass(cls.id).filter((s) => s.type !== 'capstone') : [];
  const capstone = cls?.capstoneId ? scenariosForClass(cls.id).find((s) => s.id === cls.capstoneId) : undefined;

  if (!cls) {
    return (
      <View style={[styles.center, { backgroundColor: colors.bg }]}>
        <Text style={{ color: colors.textMuted }}>Classe não encontrada.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.gold, marginTop: 8 }}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  const fav = { id: cls.id, type: 'classe' as const, title: cls.nome, meta: `Classe · ${cls.nomeEn}` };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* header com voltar + título + favoritar */}
      <View style={[styles.header, { paddingTop: insets.top + 8, borderColor: colors.goldDim }]}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Voltar" accessibilityRole="button">
          <Ionicons name="arrow-back" size={24} color={colors.gold} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.gold }]}>{cls.nome}</Text>
        <FavoriteHeart item={fav} size={24} />
      </View>

      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Logo size={44} />
        <Text style={[styles.title, { color: colors.gold }]}>{cls.nome}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>{cls.resumo}</Text>

        <View style={styles.stats}>
          <Stat label={`PV ${cls.hp}+Con`} color={colors.red} />
          <Stat label={cls.raridade} color={colors.green} />
          <Stat label={cls.atributo} color={colors.blue} />
        </View>

        <View style={{ marginTop: spacing.md, flexDirection: 'row', gap: spacing.sm }}>
          {cls.tags.map((t) => <Tag key={t} label={t} />)}
          <Tag label={`Complexidade: ${cls.complexidade}`} />
        </View>

        <Secao titulo="Descrição">
          <Text style={[styles.body, { color: colors.textMuted }]}>{cls.descricao}</Text>
        </Secao>

        <Secao titulo={cls.motor.titulo}>
          <Text style={[styles.body, { color: colors.textMuted }]}>{cls.motor.texto}</Text>
        </Secao>

        <Secao titulo="Ritmo do turno">
          <Text style={[styles.body, { color: colors.textMuted }]}>{cls.ritmo}</Text>
        </Secao>

        {!!cls.papel && (
          <Secao titulo="Papel na mesa">
            <Text style={[styles.body, { color: colors.textMuted }]}><Text style={{ fontWeight: '700' }}>Combate: </Text>{cls.papel.combate}</Text>
            <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700' }}>Exploração: </Text>{cls.papel.exploracao}</Text>
            <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700' }}>Social: </Text>{cls.papel.social}</Text>
          </Secao>
        )}

        {!!cls.decisoesNivel1?.length && (
          <Secao titulo="Decisões de nível 1">
            {cls.decisoesNivel1.map((d) => (
              <Text key={d} style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}>{`· ${d}`}</Text>
            ))}
          </Secao>
        )}

        {!!cls.cicloDeTurno && (
          <Secao titulo="Ciclo de turno">
            <Text style={[styles.body, { color: colors.textMuted }]}>{cls.cicloDeTurno}</Text>
          </Secao>
        )}

        {!!cls.recuperacaoRecursos && (
          <Secao titulo="Recuperação de recursos">
            <Text style={[styles.body, { color: colors.textMuted }]}>{cls.recuperacaoRecursos}</Text>
          </Secao>
        )}

        {!!cls.errosComuns?.length && (
          <Secao titulo="Erros comuns">
            {cls.errosComuns.map((e) => (
              <Text key={e} style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}>{`· ${e}`}</Text>
            ))}
          </Secao>
        )}

        {!!cls.turnCard && (
          <Secao titulo="Cartão de turno">
            <View style={[styles.turnCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
              <Text style={[styles.body, { color: colors.textMuted }]}><Text style={{ fontWeight: '700', color: colors.text }}>Plano A: </Text>{cls.turnCard.planoA}</Text>
              <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700', color: colors.text }}>Plano B: </Text>{cls.turnCard.planoB}</Text>
              <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700', color: colors.text }}>3ª ação: </Text>{cls.turnCard.terceiraAcao}</Text>
              {!!cls.turnCard.reacao && <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700', color: colors.text }}>Reação: </Text>{cls.turnCard.reacao}</Text>}
              {!!cls.turnCard.recursoLimitado && <Text style={[styles.body, { color: colors.textMuted, marginTop: spacing.xs }]}><Text style={{ fontWeight: '700', color: colors.text }}>Recurso: </Text>{cls.turnCard.recursoLimitado}</Text>}
            </View>
          </Secao>
        )}

        {(!!labs.length || !!capstone) && (
          <Secao titulo="Praticar">
            {labs.map((lab) => (
              <Pressable key={lab.id} onPress={() => router.push(`/cenario/${lab.id}`)} accessibilityRole="button" style={[styles.practiceRow, { borderColor: colors.cardBorder }]}>
                <Ionicons name={isCompleted(lab.id) ? 'checkmark-circle' : 'flask-outline'} size={18} color={isCompleted(lab.id) ? colors.green : colors.gold} />
                <Text style={[styles.practiceLabel, { color: colors.text }]}>{lab.title}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
              </Pressable>
            ))}
            {!!capstone && (
              <Pressable onPress={() => router.push(`/cenario/${capstone.id}`)} accessibilityRole="button" style={[styles.practiceRow, { borderColor: colors.goldDim }]}>
                <Ionicons name={isCompleted(capstone.id) ? 'checkmark-circle' : 'trophy-outline'} size={18} color={isCompleted(capstone.id) ? colors.green : colors.gold} />
                <Text style={[styles.practiceLabel, { color: colors.gold, fontWeight: '700' }]}>{capstone.title}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
              </Pressable>
            )}
          </Secao>
        )}

        {/* Dica do mestre — destaque */}
        <View style={[styles.gmTip, { backgroundColor: colors.card, borderColor: colors.goldDim }]}>
          <Text style={[styles.gmTitle, { color: colors.gold }]}>Dica do mestre</Text>
          <Text style={[styles.body, { color: colors.textMuted }]}>{cls.dicaMestre}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

function Stat({ label, color }: { label: string; color: string }) {
  return (
    <View style={[styles.stat, { borderColor: color }]}>
      <Text style={[styles.statText, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1 },
  headerTitle: { fontFamily: font.mono, fontSize: font.size.lg, fontWeight: '800' },
  title: { fontFamily: font.mono, fontSize: font.size.xxl, fontWeight: '800', marginTop: spacing.md },
  subtitle: { fontSize: font.size.md, marginTop: 4 },
  stats: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, flexWrap: 'wrap' },
  stat: { borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 8, paddingVertical: 3 },
  statText: { fontFamily: font.mono, fontSize: font.size.xs, fontWeight: '700' },
  secTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700', paddingBottom: spacing.xs, borderBottomWidth: 1, marginBottom: spacing.sm },
  body: { fontSize: font.size.sm, lineHeight: 21 },
  gmTip: { marginTop: spacing.xl, borderRadius: radius.md, borderWidth: 1, borderLeftWidth: 3, padding: spacing.lg },
  gmTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700', marginBottom: spacing.sm },
  turnCard: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md },
  practiceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.sm },
  practiceLabel: { flex: 1, fontSize: font.size.sm, fontWeight: '600' },
});

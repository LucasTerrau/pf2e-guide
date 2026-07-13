import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';
import { spells, traditions, traditionLabels, Tradition, SpellActionCost } from '../../src/data/spells';
import SearchBar from '../../src/components/SearchBar';
import EntityCard from '../../src/components/EntityCard';
import { SectionHeader } from '../../src/components/Section';
import { norm } from '../../src/utils/normalize';
import { radius, spacing, font } from '../../src/theme';

const actionsLabel = (cost: SpellActionCost) => {
  if (cost === 'reaction') return 'Reação';
  if (cost === 'variable') return '1 a 3 ações';
  if (cost === 'free') return 'Ação livre';
  return cost === 1 ? '1 ação' : `${cost} ações`;
};

export default function Magias() {
  const { colors } = useSettings();
  const [q, setQ] = useState('');
  const [trad, setTrad] = useState<Tradition | 'Todas'>('Todas');

  const lista = useMemo(() => {
    const query = norm(q);
    return spells.filter((s) => {
      const okTrad = trad === 'Todas' || s.traditions.includes(trad);
      const okQ = !query || norm(`${s.nome} ${s.nomeEn} ${s.traits.join(' ')}`).includes(query);
      return okTrad && okQ;
    });
  }, [q, trad]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <SearchBar value={q} onChangeText={setQ} placeholder="Buscar magias..." />

        {/* filtro por tradição (chips) */}
        <View style={styles.chips}>
          {traditions.map((t) => {
            const active = trad === t;
            const label = t === 'Todas' ? 'Todas' : traditionLabels[t];
            return (
              <Pressable
                key={t}
                onPress={() => setTrad(t)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.chip, { borderColor: active ? colors.gold : colors.cardBorder, backgroundColor: active ? colors.goldSoft : colors.card }]}
              >
                <Text style={{ color: active ? colors.gold : colors.textMuted, fontSize: font.size.xs, fontWeight: '600' }}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        <SectionHeader>{`Magias (${lista.length})`}</SectionHeader>
        {lista.map((s) => (
          <EntityCard
            key={s.id}
            favorite={{ id: s.id, type: 'magia', title: s.nome, meta: `Magia · ${s.traditions.map((t) => traditionLabels[t]).join('/')} · Rank ${s.rank}` }}
            title={s.nome}
            subtitle={`${s.traditions.map((t) => traditionLabels[t]).join('/')} · ${actionsLabel(s.actions)}`}
            body={s.resumo}
            badge={s.isCantrip ? 'Cantrip' : `Rank ${s.rank}`}
            tags={s.traits}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  chip: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
});

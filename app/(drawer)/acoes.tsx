import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';
import { actions, categoriasAcao, ActionCategoria, ActionCost } from '../../src/data/actions';
import SearchBar from '../../src/components/SearchBar';
import EntityCard from '../../src/components/EntityCard';
import { SectionHeader } from '../../src/components/Section';
import { norm } from '../../src/utils/normalize';
import { radius, spacing, font } from '../../src/theme';


const custoLabel = (custo: ActionCost) => {
  if (custo === 'reaction') return 'Reação';
  if (custo === 'free') return 'Ação livre';
  return custo === 1 ? '1 ação' : `${custo} ações`;
};

export default function Acoes() {
  const { colors } = useSettings();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<ActionCategoria | 'Todas'>('Todas');

  const lista = useMemo(() => {
    const query = norm(q);
    return actions.filter((a) => {
      const okCat = cat === 'Todas' || a.categoria === cat;
      const okQ = !query || norm(`${a.nome} ${a.nomeEn} ${a.resumo}`).includes(query);
      return okCat && okQ;
    });
  }, [q, cat]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <SearchBar value={q} onChangeText={setQ} placeholder="Buscar ações..." />

        <View style={styles.chips}>
          {categoriasAcao.map((c) => {
            const active = cat === c;
            return (
              <Pressable
                key={c}
                onPress={() => setCat(c)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[styles.chip, { borderColor: active ? colors.gold : colors.cardBorder, backgroundColor: active ? colors.goldSoft : colors.card }]}
              >
                <Text style={{ color: active ? colors.gold : colors.textMuted, fontSize: font.size.xs, fontWeight: '600' }}>{c}</Text>
              </Pressable>
            );
          })}
        </View>

        <SectionHeader>{`Ações (${lista.length})`}</SectionHeader>
        {lista.map((a) => (
          <EntityCard
            key={a.id}
            favorite={{ id: a.id, type: 'acao', title: a.nome, meta: `Ação · ${a.nomeEn}` }}
            title={a.nome}
            subtitle={`${a.nomeEn} · ${custoLabel(a.custo)}`}
            body={a.gatilho ? `Gatilho: ${a.gatilho}\n${a.resumo}` : a.resumo}
            badge={custoLabel(a.custo)}
            tags={[a.categoria]}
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

import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';
import { conditions, categorias, Categoria } from '../../src/data/conditions';
import SearchBar from '../../src/components/SearchBar';
import EntityCard from '../../src/components/EntityCard';
import { SectionHeader } from '../../src/components/Section';
import { norm } from '../../src/utils/normalize';
import { radius, spacing, font } from '../../src/theme';

export default function Condicoes() {
  const { colors } = useSettings();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Categoria | 'Todas'>('Todas');

  const lista = useMemo(() => {
    const query = norm(q);
    return conditions.filter((c) => {
      const okCat = cat === 'Todas' || c.categoria === cat;
      const okQ = !query || norm(`${c.nome} ${c.nomeEn} ${c.resumo}`).includes(query);
      return okCat && okQ;
    });
  }, [q, cat]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <SearchBar value={q} onChangeText={setQ} placeholder="Buscar condições..." />

        {/* filtro por categoria (chips) */}
        <View style={styles.chips}>
          {categorias.map((c) => {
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

        <SectionHeader>{`Detalhadas (${lista.length})`}</SectionHeader>
        {lista.map((c) => (
          <EntityCard
            key={c.id}
            favorite={{ id: c.id, type: 'condicao', title: c.nome, meta: `Condição · ${c.nomeEn}` }}
            title={c.nome}
            subtitle={c.nomeEn}
            body={c.resumo}
            badge={c.temValor ? 'tem valor' : undefined}
            tags={[c.categoria]}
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

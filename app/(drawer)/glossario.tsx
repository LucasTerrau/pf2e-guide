import React, { useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';
import { glossario, categoriasGlossario, GlossaryCategoria } from '../../src/data/glossario';
import SearchBar from '../../src/components/SearchBar';
import EntityCard from '../../src/components/EntityCard';
import { SectionHeader } from '../../src/components/Section';
import { norm } from '../../src/utils/normalize';
import { radius, spacing, font } from '../../src/theme';


export default function Glossario() {
  const { colors } = useSettings();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<GlossaryCategoria | 'Todas'>('Todas');

  const lista = useMemo(() => {
    const query = norm(q);
    return glossario.filter((g) => {
      const okCat = cat === 'Todas' || g.categoria === cat;
      const okQ = !query || norm(`${g.termoPt} ${g.termoEn} ${g.aliases.join(' ')} ${g.definicao}`).includes(query);
      return okCat && okQ;
    });
  }, [q, cat]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <SearchBar value={q} onChangeText={setQ} placeholder="Buscar termos..." />

        <View style={styles.chips}>
          {categoriasGlossario.map((c) => {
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

        <SectionHeader>{`Termos (${lista.length})`}</SectionHeader>
        {lista.map((g) => (
          <EntityCard
            key={g.id}
            favorite={{ id: g.id, type: 'termo', title: g.termoPt, meta: `Termo · ${g.termoEn}` }}
            title={g.termoPt}
            subtitle={g.termoEn}
            body={g.definicao}
            tags={[g.categoria, ...g.aliases]}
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

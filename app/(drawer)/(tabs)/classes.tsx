import React, { useMemo, useState } from 'react';
import { View, FlatList, Pressable, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSettings } from '../../../src/context/SettingsContext';
import { classes } from '../../../src/data/classes';
import SearchBar from '../../../src/components/SearchBar';
import EntityCard from '../../../src/components/EntityCard';
import { SectionHeader } from '../../../src/components/Section';
import { norm } from '../../../src/utils/normalize';
import { radius, spacing, font } from '../../../src/theme';
import MagiasScreen from '../magias';
import CondicoesScreen from '../condicoes';
import AcoesScreen from '../acoes';
import GlossarioScreen from '../glossario';

const CATEGORIAS = [
  { key: 'classes', label: 'Classes' },
  { key: 'magias', label: 'Magias' },
  { key: 'condicoes', label: 'Condições' },
  { key: 'acoes', label: 'Ações' },
  { key: 'glossario', label: 'Glossário' },
] as const;

type CategoriaKey = (typeof CATEGORIAS)[number]['key'];

function ClassesList() {
  const router = useRouter();
  const [q, setQ] = useState('');

  const lista = useMemo(() => {
    const query = norm(q);
    if (!query) return classes;
    return classes.filter((c) =>
      norm(`${c.nome} ${c.nomeEn} ${c.resumo} ${c.tags.join(' ')}`).includes(query)
    );
  }, [q]);

  return (
    <FlatList
      data={lista}
      keyExtractor={(c) => c.id}
      contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
      ListHeaderComponent={
        <View>
          <SearchBar value={q} onChangeText={setQ} placeholder="Buscar classes..." />
          <SectionHeader>Todas as classes</SectionHeader>
        </View>
      }
      renderItem={({ item }) => (
        <EntityCard
          favorite={{ id: item.id, type: 'classe', title: item.nome, meta: `Classe · ${item.nomeEn}` }}
          title={item.nome}
          subtitle={item.resumo}
          tags={item.tags}
          onPress={() => router.push(`/classe/${item.id}`)}
        />
      )}
    />
  );
}

export default function Catalogo() {
  const { colors } = useSettings();
  const [cat, setCat] = useState<CategoriaKey>('classes');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[styles.chips, { borderColor: colors.cardBorder }]}>
        {CATEGORIAS.map((c) => {
          const active = cat === c.key;
          return (
            <Pressable
              key={c.key}
              onPress={() => setCat(c.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[styles.chip, { borderColor: active ? colors.gold : colors.cardBorder, backgroundColor: active ? colors.goldSoft : colors.card }]}
            >
              <Text style={{ color: active ? colors.gold : colors.textMuted, fontSize: font.size.xs, fontWeight: '700' }}>{c.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {cat === 'classes' && <ClassesList />}
      {cat === 'magias' && <MagiasScreen />}
      {cat === 'condicoes' && <CondicoesScreen />}
      {cat === 'acoes' && <AcoesScreen />}
      {cat === 'glossario' && <GlossarioScreen />}
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, padding: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1 },
  chip: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
});

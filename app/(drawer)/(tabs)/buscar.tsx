import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../../../src/context/SettingsContext';
import { useFavorites } from '../../../src/context/FavoritesContext';
import { routeFor, search, type SearchItem, type SearchType } from '../../../src/data';
import SearchBar from '../../../src/components/SearchBar';
import { SectionHeader } from '../../../src/components/Section';
import { norm } from '../../../src/utils/normalize';
import { radius, spacing, font } from '../../../src/theme';

const ICON: Record<SearchType, keyof typeof Ionicons.glyphMap> = {
  classe: 'shield-half',
  magia: 'flame',
  condicao: 'lock-closed',
  dica: 'bulb',
  acao: 'flash',
  termo: 'book',
  licao: 'terminal',
};
const SUGESTOES = ['guerreiro', 'fireball', 'agarrado'];

type Result = { kind: 'content'; item: SearchItem } | { kind: 'note'; id: string; title: string; meta: string };

export default function Buscar() {
  const router = useRouter();
  const { colors } = useSettings();
  const { notes, cloudMode } = useFavorites();
  const [q, setQ] = useState('');

  const results = useMemo<Result[]>(() => {
    const query = q.trim();
    const content = (query ? search(query) : SUGESTOES.flatMap((item) => search(item).slice(0, 1))).map((item) => ({ kind: 'content' as const, item }));
    if (!query) return content;
    const normalized = norm(query);
    const noteResults = notes.filter((note) => norm(`${note.titulo} ${note.texto} ${note.categoria}`).includes(normalized)).map((note) => ({ kind: 'note' as const, id: note.id, title: note.titulo, meta: `Anotação ${cloudMode ? 'do Firestore' : 'local'} · ${note.categoria}` }));
    return [...noteResults, ...content];
  }, [cloudMode, notes, q]);

  const open = (result: Result) => {
    if (result.kind === 'note') return router.push('/(drawer)/(tabs)/favoritos');
    router.push(routeFor[result.item.type](result.item.id));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={results}
        keyExtractor={(result) => result.kind === 'note' ? `note-${result.id}` : `${result.item.type}-${result.item.id}`}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={<View><SearchBar value={q} onChangeText={setQ} placeholder="Pesquisar regras e anotações do banco..." /><Text style={[styles.hint, { color: colors.textFaint }]}>O campo consulta o catálogo e suas anotações {cloudMode ? 'salvas no Firestore' : 'do modo local'}.</Text><SectionHeader>{q.trim() ? `Resultados (${results.length})` : 'Sugestões'}</SectionHeader></View>}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.textFaint }]}>Nada encontrado para “{q}”.</Text>}
        renderItem={({ item: result }) => {
          const title = result.kind === 'note' ? result.title : result.item.title;
          const meta = result.kind === 'note' ? result.meta : result.item.meta;
          const icon = result.kind === 'note' ? 'document-text' : ICON[result.item.type];
          return <Pressable onPress={() => open(result)} accessibilityRole="button" style={[styles.row, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><Ionicons name={icon} size={22} color={colors.gold} style={{ width: 28 }} /><View style={{ flex: 1 }}><Text style={[styles.title, { color: colors.gold }]}>{title}</Text><Text style={[styles.meta, { color: colors.textMuted }]}>{meta}</Text></View><Ionicons name="chevron-forward" size={16} color={colors.textFaint} /></Pressable>;
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, marginBottom: spacing.sm },
  title: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700' },
  meta: { fontSize: font.size.xs, marginTop: 2 },
  empty: { fontSize: font.size.sm, fontStyle: 'italic', lineHeight: 20 },
  hint: { fontSize: font.size.xs, lineHeight: 18, marginTop: spacing.sm },
});

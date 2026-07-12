import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSettings } from '../../../src/context/SettingsContext';
import { useFavorites, type Note, type NoteCategory } from '../../../src/context/FavoritesContext';
import { labelFor, routeFor, type SearchType } from '../../../src/data';
import { SectionHeader } from '../../../src/components/Section';
import SearchBar from '../../../src/components/SearchBar';
import Button from '../../../src/components/Button';
import Dropdown from '../../../src/components/Dropdown';
import AppModal from '../../../src/components/AppModal';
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
const FILTERS = ['Todos', 'Classe', 'Magia', 'Condição', 'Dica', 'Ação', 'Termo', 'Lição'] as const;
const CATEGORIES = ['Regra', 'Personagem', 'Sessão', 'Campanha'] as const;

export default function Biblioteca() {
  const router = useRouter();
  const { colors } = useSettings();
  const { favorites, removeFavorite, notes, cloudMode, error: storeError, addNote, updateNote, deleteNote } = useFavorites();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Todos');
  const [query, setQuery] = useState('');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [category, setCategory] = useState<NoteCategory>('Regra');
  const [editing, setEditing] = useState<Note | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Note | null>(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const favoriteList = useMemo(() => filter === 'Todos' ? favorites : favorites.filter((item) => labelFor[item.type] === filter), [favorites, filter]);
  const noteList = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return notes;
    return notes.filter((note) => norm(`${note.titulo} ${note.texto} ${note.categoria}`).includes(q));
  }, [notes, query]);

  const clearForm = () => { setTitle(''); setText(''); setCategory('Regra'); setEditing(null); };
  const save = async () => {
    setMessage('');
    setSaving(true);
    try {
      const input = { titulo: title, texto: text, categoria: category };
      if (editing) await updateNote(editing.id, input); else await addNote(input);
      setMessage(editing ? 'Anotação atualizada.' : 'Anotação criada.');
      clearForm();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Não foi possível salvar.');
    } finally {
      setSaving(false);
    }
  };
  const edit = (note: Note) => { setEditing(note); setTitle(note.titulo); setText(note.texto); setCategory(note.categoria); };
  const remove = async () => { if (!confirmDelete) return; await deleteNote(confirmDelete.id); setConfirmDelete(null); setMessage('Anotação excluída.'); };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 50 }} keyboardShouldPersistTaps="handled">
        <View style={[styles.mode, { backgroundColor: colors.card, borderColor: cloudMode ? colors.green : colors.cardBorder }]}><Ionicons name={cloudMode ? 'cloud-done' : 'phone-portrait'} size={20} color={cloudMode ? colors.green : colors.gold} /><View style={{ flex: 1 }}><Text style={[styles.modeTitle, { color: cloudMode ? colors.green : colors.gold }]}>{cloudMode ? 'BANCO: CLOUD FIRESTORE' : 'BANCO: ARMAZENAMENTO LOCAL'}</Text><Text style={[styles.modeBody, { color: colors.textMuted }]}>{cloudMode ? 'As anotações são vinculadas ao usuário autenticado.' : 'Insira as credenciais do Firebase para ativar a nuvem.'}</Text></View></View>

        <SectionHeader>CRUD de anotações</SectionHeader>
        <TextInput value={title} onChangeText={setTitle} placeholder="Título da anotação" placeholderTextColor={colors.textFaint} accessibilityLabel="Título da anotação" style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]} />
        <View style={{ marginTop: spacing.md }}><Dropdown label="Categoria" value={category} options={CATEGORIES} onChange={setCategory} /></View>
        <TextInput value={text} onChangeText={setText} placeholder="Regra, dúvida, estratégia ou lembrete..." placeholderTextColor={colors.textFaint} accessibilityLabel="Conteúdo da anotação" multiline style={[styles.textarea, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]} />
        {!!message && <Text style={[styles.message, { color: message.includes('não') || message.includes('Informe') ? colors.heart : colors.green }]}>{message}</Text>}
        {!!storeError && <Text style={[styles.message, { color: colors.heart }]}>{storeError}</Text>}
        <Button label={editing ? 'Atualizar anotação' : 'Criar anotação'} onPress={save} loading={saving} style={{ marginTop: spacing.md }} />
        {editing && <Button label="Cancelar edição" onPress={clearForm} variant="ghost" style={{ marginTop: spacing.sm }} />}

        <SectionHeader>Pesquisar no banco</SectionHeader>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Pesquisar minhas anotações..." />
        <Text style={[styles.resultCount, { color: colors.textFaint }]}>{noteList.length} resultado(s)</Text>
        {noteList.length === 0 ? <Text style={[styles.empty, { color: colors.textFaint }]}>Nenhuma anotação encontrada.</Text> : noteList.map((note) => <View key={note.id} style={[styles.note, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><View style={{ flex: 1 }}><View style={styles.noteHeader}><Text style={[styles.noteTitle, { color: colors.gold }]}>{note.titulo}</Text><Text style={[styles.category, { color: colors.goldDim, borderColor: colors.goldDim }]}>{note.categoria}</Text></View><Text style={[styles.noteText, { color: colors.textMuted }]}>{note.texto}</Text><Text style={[styles.date, { color: colors.textFaint }]}>{new Date(note.atualizadoEm).toLocaleDateString('pt-BR')}</Text></View><View style={styles.noteActions}><Pressable onPress={() => edit(note)} accessibilityRole="button" accessibilityLabel={`Editar ${note.titulo}`}><Ionicons name="create-outline" size={20} color={colors.gold} /></Pressable><Pressable onPress={() => setConfirmDelete(note)} accessibilityRole="button" accessibilityLabel={`Excluir ${note.titulo}`}><Ionicons name="trash-outline" size={20} color={colors.heart} /></Pressable></View></View>)}

        <SectionHeader>Favoritos</SectionHeader>
        <Dropdown label="Filtrar categoria" value={filter} options={FILTERS} onChange={setFilter} />
        {favoriteList.length === 0 ? <Text style={[styles.empty, { color: colors.textFaint }]}>Nenhum favorito nesta categoria. Dê duplo-toque em um card para salvar.</Text> : favoriteList.map((favorite) => <View key={`${favorite.type}:${favorite.id}`} style={[styles.favorite, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><Ionicons name={ICON[favorite.type]} size={20} color={colors.gold} /><Pressable style={{ flex: 1 }} onPress={() => router.push(routeFor[favorite.type](favorite.id))}><Text style={[styles.favoriteTitle, { color: colors.text }]}>{favorite.title}</Text><Text style={[styles.favoriteMeta, { color: colors.textMuted }]}>{favorite.meta}</Text></Pressable><Pressable onPress={() => removeFavorite(favorite.type, favorite.id)} accessibilityLabel={`Remover ${favorite.title} dos favoritos`}><Ionicons name="close" size={20} color={colors.textFaint} /></Pressable></View>)}
      </ScrollView>
      <AppModal visible={Boolean(confirmDelete)} title="Excluir anotação?" message="Esta ação não pode ser desfeita." confirmLabel="Excluir" onConfirm={remove} onCancel={() => setConfirmDelete(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  mode: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.md, borderWidth: 1, padding: spacing.md },
  modeTitle: { fontFamily: font.mono, fontSize: font.size.xs, fontWeight: '800' },
  modeBody: { fontSize: font.size.xs, marginTop: 3 },
  input: { height: 46, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, fontSize: font.size.md },
  textarea: { minHeight: 100, borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginTop: spacing.md, fontSize: font.size.md, textAlignVertical: 'top' },
  message: { fontSize: font.size.sm, marginTop: spacing.md },
  resultCount: { fontSize: font.size.xs, marginTop: spacing.sm },
  empty: { fontSize: font.size.sm, fontStyle: 'italic', lineHeight: 20, marginTop: spacing.md },
  note: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginTop: spacing.md, flexDirection: 'row', gap: spacing.md },
  noteHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  noteTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800' },
  category: { borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: 6, paddingVertical: 1, fontSize: font.size.xs },
  noteText: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.sm },
  date: { fontSize: font.size.xs, marginTop: spacing.sm },
  noteActions: { gap: spacing.md },
  favorite: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginTop: spacing.sm },
  favoriteTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700' },
  favoriteMeta: { fontSize: font.size.xs, marginTop: 2 },
});

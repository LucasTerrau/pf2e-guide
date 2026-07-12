import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSettings } from '../../src/context/SettingsContext';
import { useAuth } from '../../src/context/AuthContext';
import { tips } from '../../src/data/tips';
import EntityCard from '../../src/components/EntityCard';
import { SectionHeader } from '../../src/components/Section';
import { spacing } from '../../src/theme';

export default function Dicas() {
  const { colors } = useSettings();
  const { user } = useAuth();
  const perfil = user?.perfil ?? 'jogador';
  const list = tips.filter((tip) => tip.perfil === perfil);
  return <View style={{ flex: 1, backgroundColor: colors.bg }}><ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}><SectionHeader>{perfil === 'gm' ? 'Orientações exclusivas do mestre' : 'Orientações para o jogador'}</SectionHeader>{list.map((tip) => <EntityCard key={tip.id} favorite={{ id: tip.id, type: 'dica', title: tip.titulo, meta: `Dica · ${perfil === 'gm' ? 'Mestre' : 'Jogador'}` }} title={tip.titulo} body={tip.resumo} />)}</ScrollView></View>;
}

import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { useSettings } from '../../src/context/SettingsContext';
import Logo from '../../src/components/Logo';
import Toggle from '../../src/components/Toggle';
import { radius, spacing, font } from '../../src/theme';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useSettings();
  return <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}><Text style={[styles.cardTitle, { color: colors.gold }]}>{title}</Text>{children}</View>;
}

export default function Sobre() {
  const { colors, altoContraste, reduzirMovimento, toggleContraste, toggleMovimento } = useSettings();
  const { firebaseReady } = useAuth();
  return <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}><View style={{ alignItems: 'center', marginVertical: spacing.lg }}><Logo size={52} /><Text style={[styles.brand, { color: colors.gold }]}>PF2E Guide</Text><Text style={[styles.version, { color: colors.textFaint }]}>versão acadêmica 2.0 · PF2e Remaster</Text></View><Block title="Sobre o aplicativo"><Text style={[styles.body, { color: colors.textMuted }]}>Onboarding de Pathfinder 2e para iniciantes. A trilha ensina regras fundamentais; o catálogo funciona como consulta complementar.</Text></Block><Block title="Acessibilidade"><Toggle label="Alto contraste" value={altoContraste} onChange={toggleContraste} /><Toggle label="Reduzir movimento" value={reduzirMovimento} onChange={toggleMovimento} /></Block><Block title="Banco e autenticação"><Text style={[styles.body, { color: colors.textMuted }]}>{firebaseReady ? 'Firebase Authentication e Cloud Firestore configurados.' : 'Firebase não configurado: o aplicativo está operando em modo local de demonstração.'}</Text></Block><Block title="Como o aplicativo foi construído"><Text style={[styles.body, { color: colors.textMuted }]}>A navegação combina Stack, Drawer, Tabs e Slot do Expo Router para separar login, catálogo de regras e trilha de aprendizagem. As anotações de sessão têm CRUD completo com busca no banco, e o catálogo inteiro é pesquisável em texto livre, tolerante a acentos. A interface usa botão, modal, dropdown, checkbox, radio button e toggle como componentes próprios, com duplo toque para favoritar conteúdo e uma barra de progresso animada na tela inicial. O app também distingue perfis de Jogador e Game Master e confirma o e-mail no cadastro.</Text></Block><Block title="Desenvolvido por"><Text style={[styles.body, { color: colors.text }]}>Lucas Terra Wachsmuth</Text><Text style={[styles.body, { color: colors.textMuted }]}>IFSULDEMINAS — Campus Passos · Ciência da Computação</Text></Block><Block title="Aviso legal"><Text style={[styles.body, { color: colors.textMuted }]}>Pathfinder é marca da Paizo Inc. Projeto acadêmico sem fins comerciais. Os resumos são editoriais e não reproduzem em massa textos do Archives of Nethys.</Text></Block></ScrollView>;
}

const styles = StyleSheet.create({ brand: { fontFamily: font.mono, fontSize: font.size.xxl, fontWeight: '800', marginTop: spacing.sm }, version: { fontFamily: font.mono, fontSize: font.size.xs, marginTop: 4 }, card: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.lg, marginBottom: spacing.md }, cardTitle: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '700', marginBottom: spacing.sm }, body: { fontSize: font.size.sm, lineHeight: 21 } });

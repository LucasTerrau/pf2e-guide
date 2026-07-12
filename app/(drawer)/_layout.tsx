import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItemList, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { useSettings } from '../../src/context/SettingsContext';
import AppModal from '../../src/components/AppModal';
import Logo from '../../src/components/Logo';
import { spacing, font } from '../../src/theme';

export default function DrawerLayout() {
  const { colors } = useSettings();
  const { user } = useAuth();
  return (
    <Drawer drawerContent={(props) => <CustomDrawer {...props} />} screenOptions={{ headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.gold, headerTitleStyle: { fontFamily: font.mono, fontWeight: '700' }, sceneStyle: { backgroundColor: colors.bg }, drawerActiveTintColor: colors.gold, drawerInactiveTintColor: colors.textMuted, drawerActiveBackgroundColor: colors.goldSoft }}>
      <Drawer.Screen name="(tabs)" options={{ title: 'Início', headerShown: false, drawerIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
      <Drawer.Screen name="dicas" options={{ title: user?.perfil === 'gm' ? 'Dicas para o Mestre' : 'Dicas para o Jogador', drawerIcon: ({ color, size }) => <Ionicons name="bulb-outline" color={color} size={size} /> }} />
      {/* Condições, Magias, Ações e Glossário viraram categorias da aba Catálogo;
          continuam registradas como rota (busca e favoritos linkam direto pra elas),
          só ficam ocultas do menu do drawer. */}
      <Drawer.Screen name="condicoes" options={{ title: 'Condições', drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="magias" options={{ title: 'Magias e Habilidades', drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="acoes" options={{ title: 'Ações', drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="glossario" options={{ title: 'Glossário', drawerItemStyle: { display: 'none' } }} />
      <Drawer.Screen name="mestre" options={{ title: 'Painel do Mestre', drawerItemStyle: user?.perfil === 'gm' ? undefined : { display: 'none' }, drawerIcon: ({ color, size }) => <Ionicons name="moon-outline" color={color} size={size} /> }} />
      <Drawer.Screen name="sobre" options={{ title: 'Sobre e Acessibilidade', drawerIcon: ({ color, size }) => <Ionicons name="information-circle-outline" color={color} size={size} /> }} />
    </Drawer>
  );
}

function CustomDrawer(props: DrawerContentComponentProps) {
  const { colors } = useSettings();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [confirm, setConfirm] = useState(false);
  const leave = async () => { setConfirm(false); await logout(); router.replace('/login'); };

  return <View style={{ flex: 1, backgroundColor: colors.bg }}><DrawerContentScrollView {...props}><View style={[styles.header, { borderColor: colors.cardBorder }]}><Logo size={40} /><View style={{ flex: 1 }}><Text style={[styles.brand, { color: colors.gold }]}>PF2E Guide</Text><Text style={[styles.user, { color: colors.textMuted }]}>{user?.nome}</Text><Text style={[styles.email, { color: colors.textFaint }]}>{user?.email}</Text></View></View><DrawerItemList {...props} /></DrawerContentScrollView><Pressable onPress={() => setConfirm(true)} accessibilityRole="button" style={[styles.logout, { borderColor: colors.cardBorder }]}><Ionicons name="log-out-outline" size={21} color={colors.heart} /><Text style={{ color: colors.heart, fontWeight: '700' }}>Sair</Text></Pressable><AppModal visible={confirm} title="Encerrar sessão?" message="Você voltará para a tela de login." confirmLabel="Sair" onConfirm={leave} onCancel={() => setConfirm(false)} /></View>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderBottomWidth: 1, marginBottom: spacing.sm },
  brand: { fontFamily: font.mono, fontSize: font.size.md, fontWeight: '800' },
  user: { fontSize: font.size.sm, marginTop: 2 },
  email: { fontSize: font.size.xs, marginTop: 1 },
  logout: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderTopWidth: 1 },
});

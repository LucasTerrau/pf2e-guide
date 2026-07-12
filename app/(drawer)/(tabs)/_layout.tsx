import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../../../src/context/SettingsContext';
import { font } from '../../../src/theme';

export default function TabsLayout() {
  const { colors } = useSettings();
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: colors.bg },
      headerTintColor: colors.gold,
      headerTitleStyle: { fontFamily: font.mono, fontWeight: '700' },
      sceneStyle: { backgroundColor: colors.bg },
      tabBarStyle: { backgroundColor: colors.tab, borderTopColor: colors.cardBorder, height: 62, paddingBottom: 6, paddingTop: 6 },
      tabBarActiveTintColor: colors.gold,
      tabBarInactiveTintColor: colors.textFaint,
      tabBarLabelStyle: { fontSize: 10 },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Início', headerShown: false, tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }} />
      <Tabs.Screen name="aprender" options={{ title: 'Aprender', tabBarIcon: ({ color, size }) => <Ionicons name="terminal" color={color} size={size} /> }} />
      <Tabs.Screen name="classes" options={{ title: 'Catálogo', tabBarIcon: ({ color, size }) => <Ionicons name="albums" color={color} size={size} /> }} />
      <Tabs.Screen name="buscar" options={{ title: 'Buscar', tabBarIcon: ({ color, size }) => <Ionicons name="search" color={color} size={size} /> }} />
      <Tabs.Screen name="favoritos" options={{ title: 'Biblioteca', tabBarIcon: ({ color, size }) => <Ionicons name="library" color={color} size={size} /> }} />
    </Tabs>
  );
}

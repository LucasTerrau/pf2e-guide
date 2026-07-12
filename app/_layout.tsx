import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../src/context/AuthContext';
import { FavoritesProvider } from '../src/context/FavoritesContext';
import { LearningProvider } from '../src/context/LearningContext';
import { SettingsProvider, useSettings } from '../src/context/SettingsContext';

function Navigation() {
  const { colors, reduzirMovimento } = useSettings();
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.bg },
          animation: reduzirMovimento ? 'none' : 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="cadastro" />
        <Stack.Screen name="recuperar-senha" />
        <Stack.Screen name="(drawer)" />
        <Stack.Screen name="classe" />
        <Stack.Screen name="licao" />
        <Stack.Screen name="cenario" />
        <Stack.Screen name="+not-found" options={{ animation: reduzirMovimento ? 'none' : 'default' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <SettingsProvider>
          <AuthProvider>
            <LearningProvider>
              <FavoritesProvider>
                <Navigation />
              </FavoritesProvider>
            </LearningProvider>
          </AuthProvider>
        </SettingsProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

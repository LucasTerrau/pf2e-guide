import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../src/context/AuthContext';
import { useSettings } from '../src/context/SettingsContext';
import Logo from '../src/components/Logo';
import Button from '../src/components/Button';
import { radius, spacing, font } from '../src/theme';

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, reduzirMovimento } = useSettings();
  const { login, firebaseReady } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const fade = useRef(new Animated.Value(reduzirMovimento ? 1 : 0)).current;
  const slide = useRef(new Animated.Value(reduzirMovimento ? 0 : 16)).current;

  useEffect(() => {
    if (reduzirMovimento) return;
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, [fade, reduzirMovimento, slide]);

  const entrar = async () => {
    setErro('');
    setLoading(true);
    try {
      await login(email, senha);
      router.replace('/(drawer)/(tabs)');
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível entrar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 32 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={{ alignItems: 'center', opacity: fade, transform: [{ translateY: slide }] }}>
          <Logo size={56} />
          <Text style={[styles.brand, { color: colors.gold }]}>PF2E Guide</Text>
          <Text style={[styles.tagline, { color: colors.textMuted }]}>Aprenda o sistema. Entre na mesa sem travar.</Text>
        </Animated.View>

        {!firebaseReady && (
          <View style={[styles.notice, { backgroundColor: colors.goldSoft, borderColor: colors.goldDim }]}>
            <Text style={[styles.noticeTitle, { color: colors.gold }]}>MODO DE DEMONSTRAÇÃO</Text>
            <Text style={[styles.noticeBody, { color: colors.textMuted }]}>As variáveis do Firebase ainda não foram inseridas. O aplicativo continua funcional localmente; use um e-mail iniciado por “gm” para testar o perfil de mestre.</Text>
          </View>
        )}

        <View style={styles.form}>
          <Field label="E-mail">
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="voce@mesa.com"
              placeholderTextColor={colors.textFaint}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              accessibilityLabel="E-mail"
              style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            />
          </Field>
          <Field label="Senha">
            <TextInput
              value={senha}
              onChangeText={setSenha}
              placeholder="mínimo de 6 caracteres"
              placeholderTextColor={colors.textFaint}
              secureTextEntry
              autoComplete="password"
              accessibilityLabel="Senha"
              style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]}
            />
          </Field>

          {!!erro && <Text style={[styles.erro, { color: colors.heart }]} accessibilityLiveRegion="polite">{erro}</Text>}
          <Button label="Entrar" onPress={entrar} loading={loading} style={{ marginTop: spacing.md }} />
          <Button label="Criar conta" onPress={() => router.push('/cadastro')} variant="ghost" style={{ marginTop: spacing.md }} />
          <Pressable onPress={() => router.push('/recuperar-senha')} accessibilityRole="button">
            <Text style={[styles.link, { color: colors.textMuted }]}>Esqueci minha senha</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const { colors } = useSettings();
  return <View style={{ marginBottom: spacing.md }}><Text style={[styles.label, { color: colors.textFaint }]}>{label}</Text>{children}</View>;
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: spacing.xl, flexGrow: 1 },
  brand: { fontFamily: font.mono, fontSize: font.size.xxl, fontWeight: '800', marginTop: spacing.md, letterSpacing: 0.5 },
  tagline: { fontSize: font.size.sm, marginTop: 4, textAlign: 'center' },
  notice: { borderRadius: radius.md, borderWidth: 1, padding: spacing.md, marginTop: spacing.xl },
  noticeTitle: { fontFamily: font.mono, fontSize: font.size.xs, fontWeight: '800', marginBottom: 4 },
  noticeBody: { fontSize: font.size.xs, lineHeight: 18 },
  form: { marginTop: spacing.xl },
  label: { fontSize: font.size.xs, marginBottom: spacing.xs, letterSpacing: 1, textTransform: 'uppercase' },
  input: { height: 48, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, fontSize: font.size.md },
  erro: { marginTop: spacing.sm, fontSize: font.size.sm },
  link: { textAlign: 'center', marginTop: spacing.lg, fontSize: font.size.sm, textDecorationLine: 'underline' },
});

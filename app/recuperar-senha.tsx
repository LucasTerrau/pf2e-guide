import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../src/context/AuthContext';
import { useSettings } from '../src/context/SettingsContext';
import Button from '../src/components/Button';
import { radius, spacing, font } from '../src/theme';

export default function RecuperarSenha() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { resetPassword, firebaseReady } = useAuth();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const enviar = async () => {
    setMessage('');
    setLoading(true);
    try {
      await resetPassword(email);
      setMessage(firebaseReady ? 'E-mail de recuperação enviado.' : 'Modo demonstração: nenhum e-mail foi enviado.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Não foi possível enviar o e-mail.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.container, { backgroundColor: colors.bg, paddingTop: insets.top + spacing.xxl }]}>
      <Text style={[styles.title, { color: colors.gold }]}>Recuperar senha</Text>
      <Text style={[styles.body, { color: colors.textMuted }]}>Informe o e-mail cadastrado para receber o link de redefinição.</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="voce@mesa.com" placeholderTextColor={colors.textFaint} style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]} />
      {!!message && <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text>}
      <Button label="Enviar link" onPress={enviar} loading={loading} style={{ marginTop: spacing.lg }} />
      <Button label="Voltar" onPress={() => router.back()} variant="ghost" style={{ marginTop: spacing.md }} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.xl },
  title: { fontFamily: font.mono, fontSize: font.size.xl, fontWeight: '800' },
  body: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.md },
  input: { height: 48, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, marginTop: spacing.xl, fontSize: font.size.md },
  message: { fontSize: font.size.sm, marginTop: spacing.md },
});

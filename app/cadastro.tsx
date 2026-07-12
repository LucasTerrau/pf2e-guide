import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../src/context/AuthContext';
import { useSettings } from '../src/context/SettingsContext';
import type { Perfil } from '../src/data/tips';
import Button from '../src/components/Button';
import Checkbox from '../src/components/Checkbox';
import RadioGroup from '../src/components/RadioGroup';
import { radius, spacing, font } from '../src/theme';

export default function Cadastro() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useSettings();
  const { register } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState<Perfil>('jogador');
  const [aceitou, setAceitou] = useState(false);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState('');

  const cadastrar = async () => {
    if (!aceitou) return setErro('Confirme que este é um projeto acadêmico e que aceita criar o perfil.');
    setErro('');
    setLoading(true);
    try {
      await register({ nome, email, senha, perfil });
      router.replace('/(drawer)/(tabs)');
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Não foi possível criar a conta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + spacing.xl, paddingBottom: insets.bottom + spacing.xl, paddingHorizontal: spacing.xl }} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.gold }]}>Criar conta</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>O perfil define quais funções aparecem no aplicativo.</Text>

        <Field label="Nome"><Input value={nome} onChangeText={setNome} placeholder="Aventureiro" /></Field>
        <Field label="E-mail"><Input value={email} onChangeText={setEmail} placeholder="voce@mesa.com" keyboardType="email-address" autoCapitalize="none" /></Field>
        <Field label="Senha"><Input value={senha} onChangeText={setSenha} placeholder="mínimo de 6 caracteres" secureTextEntry /></Field>
        <Field label="Tipo de usuário">
          <RadioGroup<Perfil>
            value={perfil}
            onChange={setPerfil}
            options={[
              { value: 'jogador', label: 'Jogador', icon: '☀️' },
              { value: 'gm', label: 'Game Master', icon: '🌙' },
            ]}
          />
        </Field>
        <Checkbox label="Estou ciente de que este é um projeto acadêmico sem fins comerciais" checked={aceitou} onChange={setAceitou} />
        {!!erro && <Text style={[styles.error, { color: colors.heart }]}>{erro}</Text>}
        <Button label="Cadastrar" onPress={cadastrar} loading={loading} style={{ marginTop: spacing.lg }} />
        <Button label="Voltar ao login" onPress={() => router.back()} variant="ghost" style={{ marginTop: spacing.md }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const { colors } = useSettings();
  return <View style={{ marginTop: spacing.lg }}><Text style={[styles.label, { color: colors.textFaint }]}>{label}</Text>{children}</View>;
}

function Input(props: React.ComponentProps<typeof TextInput>) {
  const { colors } = useSettings();
  return <TextInput {...props} placeholderTextColor={colors.textFaint} style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.cardBorder }]} />;
}

const styles = StyleSheet.create({
  title: { fontFamily: font.mono, fontSize: font.size.xxl, fontWeight: '800' },
  subtitle: { fontSize: font.size.sm, lineHeight: 20, marginTop: spacing.sm },
  label: { fontSize: font.size.xs, textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.xs },
  input: { height: 48, borderRadius: radius.md, borderWidth: 1, paddingHorizontal: spacing.md, fontSize: font.size.md },
  error: { marginTop: spacing.md, fontSize: font.size.sm },
});

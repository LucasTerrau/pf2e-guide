import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import type { Perfil } from '../data/tips';
import { auth, db, firebaseConfigured, firebaseErrorMessage } from '../lib/firebase';

export type AppUser = {
  uid: string;
  nome: string;
  email: string;
  perfil: Perfil;
  emailVerificado: boolean;
  demo: boolean;
};

type RegisterInput = {
  nome: string;
  email: string;
  senha: string;
  perfil: Perfil;
};

type AuthState = {
  user: AppUser | null;
  loading: boolean;
  firebaseReady: boolean;
  login: (email: string, senha: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
};

const DEMO_KEY = '@pf2e/demo-user';
const DEMO_ACCOUNTS_KEY = '@pf2e/demo-accounts';
const AuthContext = createContext<AuthState | null>(null);

export const emailValido = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const nomeDoEmail = (email: string) => {
  const base = email.split('@')[0].replace(/[._-]+/g, ' ');
  return base.replace(/\b\w/g, (c) => c.toUpperCase()) || 'Aventureiro';
};

async function readDemoAccounts(): Promise<Record<string, AppUser>> {
  const raw = await AsyncStorage.getItem(DEMO_ACCOUNTS_KEY);
  if (!raw) return {};

  try {
    const parsed = JSON.parse(raw) as Record<string, AppUser>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    await AsyncStorage.removeItem(DEMO_ACCOUNTS_KEY);
    return {};
  }
}

async function saveDemoAccount(account: AppUser): Promise<void> {
  const accounts = await readDemoAccounts();
  accounts[account.email] = account;
  await AsyncStorage.setItem(DEMO_ACCOUNTS_KEY, JSON.stringify(accounts));
}

async function loadProfile(uid: string, email: string, fallbackName: string): Promise<AppUser> {
  if (!db) throw new Error('Firebase não configurado.');
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    const profile = {
      nome: fallbackName,
      email,
      perfil: 'jogador' as Perfil,
      criadoEm: serverTimestamp(),
    };
    await setDoc(ref, profile);
    return {
      uid,
      nome: fallbackName,
      email,
      perfil: 'jogador',
      emailVerificado: Boolean(auth?.currentUser?.emailVerified),
      demo: false,
    };
  }

  const data = snap.data() as { nome?: string; perfil?: Perfil };
  return {
    uid,
    nome: data.nome || fallbackName,
    email,
    perfil: data.perfil === 'gm' ? 'gm' : 'jogador',
    emailVerificado: Boolean(auth?.currentUser?.emailVerified),
    demo: false,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  // Evita que onAuthStateChanged tente criar/carregar um perfil no meio
  // de um cadastro ou login iniciado manualmente.
  const authOperationRef = useRef<'login' | 'register' | null>(null);

  useEffect(() => {
    if (!firebaseConfigured || !auth) {
      AsyncStorage.getItem(DEMO_KEY)
        .then(async (raw) => {
          if (!raw) return;
          try {
            const storedUser = JSON.parse(raw) as AppUser;
            setUser(storedUser);
            // Migra a sessão das versões anteriores para o cadastro local,
            // preservando inclusive o perfil Game Master após o logout.
            await saveDemoAccount(storedUser);
          } catch {
            await AsyncStorage.removeItem(DEMO_KEY);
          }
        })
        .finally(() => setLoading(false));
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (!firebaseUser?.email) {
          setUser(null);
          return;
        }

        // createUserWithEmailAndPassword e signInWithEmailAndPassword disparam
        // este listener imediatamente. Durante uma operação manual, a própria
        // função de login/cadastro carrega o perfil para impedir uma condição
        // de corrida que transformava contas GM em jogador.
        if (authOperationRef.current) return;

        const profile = await loadProfile(
          firebaseUser.uid,
          firebaseUser.email,
          firebaseUser.displayName || nomeDoEmail(firebaseUser.email),
        );
        setUser(profile);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, senha: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!emailValido(cleanEmail)) throw new Error('E-mail inválido.');
    if (senha.length < 6) throw new Error('A senha precisa de pelo menos 6 caracteres.');

    if (!firebaseConfigured || !auth) {
      const accounts = await readDemoAccounts();
      const savedAccount = accounts[cleanEmail];
      const demoUser: AppUser = savedAccount ?? {
        uid: `demo-${cleanEmail}`,
        nome: nomeDoEmail(cleanEmail),
        email: cleanEmail,
        perfil: cleanEmail.startsWith('gm') ? 'gm' : 'jogador',
        emailVerificado: true,
        demo: true,
      };

      // Contas criadas no cadastro local mantêm nome e perfil depois do logout.
      await saveDemoAccount(demoUser);
      await AsyncStorage.setItem(DEMO_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      return;
    }

    authOperationRef.current = 'login';
    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, senha);
      if (!credential.user.email) throw new Error('A conta não possui um e-mail válido.');

      const profile = await loadProfile(
        credential.user.uid,
        credential.user.email,
        credential.user.displayName || nomeDoEmail(credential.user.email),
      );
      setUser(profile);
    } catch (error) {
      throw new Error(firebaseErrorMessage(error));
    } finally {
      authOperationRef.current = null;
    }
  };

  const register = async ({ nome, email, senha, perfil }: RegisterInput) => {
    const cleanName = nome.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) throw new Error('Informe um nome com pelo menos 2 caracteres.');
    if (!emailValido(cleanEmail)) throw new Error('E-mail inválido.');
    if (senha.length < 6) throw new Error('A senha precisa de pelo menos 6 caracteres.');

    if (!firebaseConfigured || !auth || !db) {
      const accounts = await readDemoAccounts();
      if (accounts[cleanEmail]) throw new Error('Este e-mail já está cadastrado no modo de demonstração.');

      const demoUser: AppUser = {
        uid: `demo-${Date.now()}`,
        nome: cleanName,
        email: cleanEmail,
        perfil,
        emailVerificado: true,
        demo: true,
      };
      await saveDemoAccount(demoUser);
      await AsyncStorage.setItem(DEMO_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      return;
    }

    authOperationRef.current = 'register';
    try {
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, senha);
      await updateProfile(credential.user, { displayName: cleanName });
      await setDoc(doc(db, 'users', credential.user.uid), {
        nome: cleanName,
        email: cleanEmail,
        perfil,
        criadoEm: serverTimestamp(),
      });
      await sendEmailVerification(credential.user);
      setUser({
        uid: credential.user.uid,
        nome: cleanName,
        email: cleanEmail,
        perfil,
        emailVerificado: false,
        demo: false,
      });
    } catch (error) {
      throw new Error(firebaseErrorMessage(error));
    } finally {
      authOperationRef.current = null;
    }
  };

  const resetPassword = async (email: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!emailValido(cleanEmail)) throw new Error('Informe um e-mail válido.');
    if (!firebaseConfigured || !auth) return;
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
    } catch (error) {
      throw new Error(firebaseErrorMessage(error));
    }
  };

  const logout = async () => {
    if (firebaseConfigured && auth) await signOut(auth);
    await AsyncStorage.removeItem(DEMO_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, firebaseReady: firebaseConfigured, login, register, resetPassword, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth precisa estar dentro de AuthProvider');
  return ctx;
};

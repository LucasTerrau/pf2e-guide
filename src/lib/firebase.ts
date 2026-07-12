import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAgSqMMV8S9w_gvp_Bu4eSg6l7q6iV3s98",
  authDomain: "projeto-mobile-app-2631a.firebaseapp.com",
  projectId: "projeto-mobile-app-2631a",
  storageBucket: "projeto-mobile-app-2631a.firebasestorage.app",
  messagingSenderId: "899365366982",
  appId: "1:899365366982:web:ab1576fc4c581d8349fbc7",
  measurementId: "G-7GT2VT0MX0"
};

export const firebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (firebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export { app, auth, db };

export function firebaseErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error && 'code' in error
    ? String((error as { code?: string }).code)
    : '';

  const messages: Record<string, string> = {
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/invalid-email': 'O e-mail informado é inválido.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/missing-password': 'Informe a senha.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/operation-not-allowed': 'Login por e-mail/senha está desativado no console do Firebase.',
    'auth/network-request-failed': 'Sem conexão com o Firebase. Verifique a internet.',
    'auth/too-many-requests': 'Muitas tentativas. Aguarde um pouco e tente novamente.',
    'permission-denied': 'Você não tem permissão para executar esta ação.',
    'unavailable': 'O serviço está temporariamente indisponível.',
  };

  return messages[code] ?? 'Não foi possível concluir a operação.';
}

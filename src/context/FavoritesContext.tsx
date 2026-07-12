import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import type { SearchType } from '../data';
import { useAuth } from './AuthContext';
import { db, firebaseConfigured, firebaseErrorMessage } from '../lib/firebase';

export type Favorite = {
  id: string;
  type: SearchType;
  title: string;
  meta: string;
};

export type NoteCategory = 'Regra' | 'Personagem' | 'Sessão' | 'Campanha';

export type Note = {
  id: string;
  titulo: string;
  texto: string;
  categoria: NoteCategory;
  criadoEm: number;
  atualizadoEm: number;
};

type NoteInput = Pick<Note, 'titulo' | 'texto' | 'categoria'>;

type Store = {
  favorites: Favorite[];
  notes: Note[];
  ready: boolean;
  cloudMode: boolean;
  error: string;
  isFavorite: (type: SearchType, id: string) => boolean;
  toggleFavorite: (fav: Favorite) => void;
  removeFavorite: (type: SearchType, id: string) => void;
  addNote: (input: NoteInput) => Promise<void>;
  updateNote: (id: string, input: NoteInput) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
};

const Ctx = createContext<Store | null>(null);

const safeParse = <T,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');

  const userKey = user?.uid ?? 'guest';
  const favKey = useMemo(() => `@pf2e/favorites:${userKey}`, [userKey]);
  const noteKey = useMemo(() => `@pf2e/notes:${userKey}`, [userKey]);
  const cloudMode = Boolean(user && !user.demo && firebaseConfigured && db);

  useEffect(() => {
    setReady(false);
    setError('');
    AsyncStorage.getItem(favKey).then((raw) => setFavorites(safeParse(raw, [])));

    if (!user) {
      setNotes([]);
      setReady(true);
      return;
    }

    if (!cloudMode || !db) {
      AsyncStorage.getItem(noteKey)
        .then((raw) => setNotes(safeParse(raw, [])))
        .finally(() => setReady(true));
      return;
    }

    const notesQuery = query(
      collection(db, 'users', user.uid, 'notes'),
      orderBy('atualizadoEm', 'desc'),
    );
    const unsubscribe = onSnapshot(
      notesQuery,
      (snapshot) => {
        setNotes(snapshot.docs.map((item) => {
          const data = item.data();
          return {
            id: item.id,
            titulo: String(data.titulo ?? 'Sem título'),
            texto: String(data.texto ?? ''),
            categoria: (data.categoria ?? 'Regra') as NoteCategory,
            criadoEm: data.criadoEm?.toMillis?.() ?? Date.now(),
            atualizadoEm: data.atualizadoEm?.toMillis?.() ?? Date.now(),
          };
        }));
        setReady(true);
      },
      (firebaseError) => {
        setError(firebaseErrorMessage(firebaseError));
        setReady(true);
      },
    );
    return unsubscribe;
  }, [cloudMode, favKey, noteKey, user]);

  const persistFavorites = (updater: (current: Favorite[]) => Favorite[]) => {
    setFavorites((current) => {
      const next = updater(current);
      AsyncStorage.setItem(favKey, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  };

  const isFavorite = (type: SearchType, id: string) =>
    favorites.some((favorite) => favorite.type === type && favorite.id === id);

  const toggleFavorite = (favorite: Favorite) => {
    persistFavorites((current) => {
      const exists = current.some((item) => item.type === favorite.type && item.id === favorite.id);
      return exists
        ? current.filter((item) => !(item.type === favorite.type && item.id === favorite.id))
        : [favorite, ...current];
    });
  };

  const removeFavorite = (type: SearchType, id: string) => {
    persistFavorites((current) => current.filter((item) => !(item.type === type && item.id === id)));
  };

  const validateNote = (input: NoteInput) => {
    if (input.titulo.trim().length < 2) throw new Error('Informe um título para a anotação.');
    if (input.texto.trim().length < 2) throw new Error('Escreva o conteúdo da anotação.');
  };

  const addNote = async (input: NoteInput) => {
    validateNote(input);
    setError('');
    if (cloudMode && db && user) {
      try {
        await addDoc(collection(db, 'users', user.uid, 'notes'), {
          titulo: input.titulo.trim(),
          texto: input.texto.trim(),
          categoria: input.categoria,
          criadoEm: serverTimestamp(),
          atualizadoEm: serverTimestamp(),
        });
        return;
      } catch (firebaseError) {
        const message = firebaseErrorMessage(firebaseError);
        setError(message);
        throw new Error(message);
      }
    }

    const now = Date.now();
    setNotes((current) => {
      const next = [{ id: String(now), ...input, titulo: input.titulo.trim(), texto: input.texto.trim(), criadoEm: now, atualizadoEm: now }, ...current];
      AsyncStorage.setItem(noteKey, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  };

  const updateNote = async (id: string, input: NoteInput) => {
    validateNote(input);
    setError('');
    if (cloudMode && db && user) {
      try {
        await updateDoc(doc(db, 'users', user.uid, 'notes', id), {
          titulo: input.titulo.trim(),
          texto: input.texto.trim(),
          categoria: input.categoria,
          atualizadoEm: serverTimestamp(),
        });
        return;
      } catch (firebaseError) {
        const message = firebaseErrorMessage(firebaseError);
        setError(message);
        throw new Error(message);
      }
    }

    setNotes((current) => {
      const next = current.map((note) => note.id === id
        ? { ...note, ...input, titulo: input.titulo.trim(), texto: input.texto.trim(), atualizadoEm: Date.now() }
        : note);
      AsyncStorage.setItem(noteKey, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  };

  const deleteNote = async (id: string) => {
    setError('');
    if (cloudMode && db && user) {
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'notes', id));
        return;
      } catch (firebaseError) {
        const message = firebaseErrorMessage(firebaseError);
        setError(message);
        throw new Error(message);
      }
    }

    setNotes((current) => {
      const next = current.filter((note) => note.id !== id);
      AsyncStorage.setItem(noteKey, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  };

  return (
    <Ctx.Provider value={{
      favorites,
      notes,
      ready,
      cloudMode,
      error,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      addNote,
      updateNote,
      deleteNote,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useFavorites = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useFavorites precisa estar dentro de FavoritesProvider');
  return ctx;
};

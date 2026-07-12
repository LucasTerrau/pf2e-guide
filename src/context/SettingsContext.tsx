import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors as base, highContrast } from '../theme';

type Settings = {
  altoContraste: boolean;
  reduzirMovimento: boolean;
  toggleContraste: () => void;
  toggleMovimento: () => void;
  colors: typeof base;
};

const KEY = '@pf2e/settings';
const Ctx = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [altoContraste, setAlto] = useState(false);
  const [reduzirMovimento, setReduz] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        setAlto(Boolean(parsed.altoContraste));
        setReduz(Boolean(parsed.reduzirMovimento));
      } catch {
        AsyncStorage.removeItem(KEY);
      }
    });
  }, []);

  const persist = (contrast: boolean, motion: boolean) => AsyncStorage.setItem(KEY, JSON.stringify({ altoContraste: contrast, reduzirMovimento: motion })).catch(() => undefined);
  const toggleContraste = () => { const next = !altoContraste; setAlto(next); persist(next, reduzirMovimento); };
  const toggleMovimento = () => { const next = !reduzirMovimento; setReduz(next); persist(altoContraste, next); };
  const colors = altoContraste ? { ...base, ...highContrast } : base;

  return <Ctx.Provider value={{ altoContraste, reduzirMovimento, toggleContraste, toggleMovimento, colors }}>{children}</Ctx.Provider>;
}

export const useSettings = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useSettings precisa estar dentro de SettingsProvider');
  return ctx;
};

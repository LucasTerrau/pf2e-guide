import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lessons } from '../data/lessons';
import { scenarios } from '../data/scenarios';
import { useAuth } from './AuthContext';

type LearningState = {
  completed: string[];
  ready: boolean;
  xp: number;
  level: number;
  completedCount: number;
  totalCount: number;
  progress: number;
  isCompleted: (id: string) => boolean;
  isUnlocked: (id: string) => boolean;
  completeLesson: (id: string) => Promise<void>;
  completeScenario: (id: string) => Promise<void>;
  resetProgress: () => Promise<void>;
};

const Ctx = createContext<LearningState | null>(null);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [completed, setCompleted] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const key = `@pf2e/progress:${user?.uid ?? 'guest'}`;

  useEffect(() => {
    setReady(false);
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!raw) return setCompleted([]);
        try {
          const parsed = JSON.parse(raw);
          setCompleted(Array.isArray(parsed) ? parsed : []);
        } catch {
          setCompleted([]);
        }
      })
      .finally(() => setReady(true));
  }, [key]);

  const isCompleted = (id: string) => completed.includes(id);
  const isUnlocked = (id: string) => {
    const lesson = lessons.find((item) => item.id === id);
    return Boolean(lesson && (!lesson.prerequisite || completed.includes(lesson.prerequisite)));
  };

  const completeLesson = async (id: string) => {
    if (!isUnlocked(id)) throw new Error('Conclua a lição anterior primeiro.');
    if (completed.includes(id)) return;
    const next = [...completed, id];
    setCompleted(next);
    await AsyncStorage.setItem(key, JSON.stringify(next));
  };

  const completeScenario = async (id: string) => {
    if (completed.includes(id)) return;
    const next = [...completed, id];
    setCompleted(next);
    await AsyncStorage.setItem(key, JSON.stringify(next));
  };

  const resetProgress = async () => {
    setCompleted([]);
    await AsyncStorage.removeItem(key);
  };

  const xp = useMemo(
    () =>
      lessons.filter((lesson) => completed.includes(lesson.id)).reduce((sum, lesson) => sum + lesson.xp, 0) +
      scenarios.filter((scenario) => completed.includes(scenario.id)).reduce((sum, scenario) => sum + scenario.xp, 0),
    [completed],
  );
  const totalCount = lessons.length;
  const completedCount = completed.length;
  const progress = totalCount ? completedCount / totalCount : 0;
  const level = xp >= 300 ? 3 : xp >= 100 ? 2 : 1;

  return (
    <Ctx.Provider value={{
      completed,
      ready,
      xp,
      level,
      completedCount,
      totalCount,
      progress,
      isCompleted,
      isUnlocked,
      completeLesson,
      completeScenario,
      resetProgress,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const useLearning = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLearning precisa estar dentro de LearningProvider');
  return ctx;
};

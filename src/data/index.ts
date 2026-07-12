// Índice de busca unificado (RF-03). Une classes, magias, condições, dicas,
// ações, glossário e lições num formato comum, com busca tolerante a PT e EN.

import { classes } from './classes';
import { spells, traditionLabels } from './spells';
import { conditions } from './conditions';
import { tips } from './tips';
import { actions } from './actions';
import { glossario } from './glossario';
import { lessons } from './lessons';
import { norm } from '../utils/normalize';

export type SearchType = 'classe' | 'magia' | 'condicao' | 'dica' | 'acao' | 'termo' | 'licao';

export type SearchItem = {
  id: string;
  type: SearchType;
  title: string;
  meta: string; // subtítulo mostrado no card
  keywords: string; // texto usado no match (PT + EN, minúsculo)
};

export const searchIndex: SearchItem[] = [
  ...classes.map((c) => ({
    id: c.id,
    type: 'classe' as const,
    title: c.nome,
    meta: `Classe · ${c.nomeEn}`,
    keywords: `${c.nome} ${c.nomeEn} ${c.resumo} ${c.tags.join(' ')}`.toLowerCase(),
  })),
  ...spells.map((s) => ({
    id: s.id,
    type: 'magia' as const,
    title: s.nome,
    meta: `Magia · ${s.traditions.map((t) => traditionLabels[t]).join('/')} · Rank ${s.rank}`,
    keywords: `${s.nome} ${s.nomeEn} ${s.traditions.join(' ')} ${s.traits.join(' ')}`.toLowerCase(),
  })),
  ...conditions.map((c) => ({
    id: c.id,
    type: 'condicao' as const,
    title: c.nome,
    meta: `Condição · ${c.nomeEn}`,
    keywords: `${c.nome} ${c.nomeEn} ${c.resumo}`.toLowerCase(),
  })),
  ...tips.map((t) => ({
    id: t.id,
    type: 'dica' as const,
    title: t.titulo,
    meta: `Dica · ${t.perfil === 'gm' ? 'Mestre' : 'Jogador'}`,
    keywords: `${t.titulo} ${t.resumo}`.toLowerCase(),
  })),
  ...actions.map((a) => ({
    id: a.id,
    type: 'acao' as const,
    title: a.nome,
    meta: `Ação · ${a.nomeEn}`,
    keywords: `${a.nome} ${a.nomeEn} ${a.resumo} ${a.categoria}`.toLowerCase(),
  })),
  ...glossario.map((g) => ({
    id: g.id,
    type: 'termo' as const,
    title: g.termoPt,
    meta: `Termo · ${g.termoEn}`,
    keywords: `${g.termoPt} ${g.termoEn} ${g.aliases.join(' ')} ${g.definicao}`.toLowerCase(),
  })),
  ...lessons.map((l) => ({
    id: l.id,
    type: 'licao' as const,
    title: l.title,
    meta: `Lição · ${l.summary}`,
    keywords: `${l.title} ${l.summary} ${l.objective}`.toLowerCase(),
  })),
];

export function search(query: string): SearchItem[] {
  const q = norm(query);
  if (!q) return [];
  return searchIndex.filter((item) => norm(item.keywords).includes(q));
}

// rota de destino ao tocar num resultado
export const routeFor: Record<SearchType, (id: string) => string> = {
  classe: (id) => `/classe/${id}`,
  magia: () => '/(drawer)/magias',
  condicao: () => '/(drawer)/condicoes',
  dica: () => '/(drawer)/dicas',
  acao: () => '/(drawer)/acoes',
  termo: () => '/(drawer)/glossario',
  licao: (id) => `/licao/${id}`,
};

export const labelFor: Record<SearchType, string> = {
  classe: 'Classe',
  magia: 'Magia',
  condicao: 'Condição',
  dica: 'Dica',
  acao: 'Ação',
  termo: 'Termo',
  licao: 'Lição',
};

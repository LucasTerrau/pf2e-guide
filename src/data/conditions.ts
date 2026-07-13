// Condições do núcleo (cap. 12.2 do documento mestre). Termos PT/EN para busca tolerante.

import type { EditorialMeta } from './editorial';

export type Categoria = 'Combate' | 'Movimento' | 'Percepção' | 'Vitalidade';

export type Condition = EditorialMeta & {
  id: string;
  nome: string;
  nomeEn: string;
  categoria: Categoria;
  temValor: boolean;
  resumo: string;
};

const GM_CORE_SOURCE = 'GM Core (Remaster) — Archives of Nethys';
const REVIEWED = '2026-07-12';

export const conditions: Condition[] = [
  {
    id: 'desprevenido',
    nome: 'Desprevenido',
    nomeEn: 'Off-guard',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: false,
    resumo:
      'Penalidade de circunstância de -2 na CA contra quem se beneficia da condição. É o gatilho do Ataque Furtivo do Ladino.',
  },
  {
    id: 'apavorado',
    nome: 'Apavorado',
    nomeEn: 'Frightened',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: true,
    resumo:
      'Penalidade de status igual ao valor em todos os testes e DCs. Normalmente reduz em 1 ao fim de cada turno.',
  },
  {
    id: 'caido',
    nome: 'Caído',
    nomeEn: 'Prone',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Movimento',
    temValor: false,
    resumo:
      'Está no chão: desprevenido, com penalidade em ataques, e normalmente precisa gastar uma ação (Levantar) para sair.',
  },
  {
    id: 'agarrado',
    nome: 'Agarrado',
    nomeEn: 'Grabbed',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Movimento',
    temValor: false,
    resumo:
      'Imobilizado e desprevenido. Dificulta ações com o traço manipular. Sair exige a ação Escapar.',
  },
  {
    id: 'preso',
    nome: 'Preso',
    nomeEn: 'Restrained',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Movimento',
    temValor: false,
    resumo:
      'Versão mais severa de Agarrado: restringe quase todas as ações com traço de ataque ou manipular.',
  },
  {
    id: 'lento',
    nome: 'Lento',
    nomeEn: 'Slowed',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: true,
    resumo:
      'Recupera menos ações no início do turno, igual ao valor. Lento 1 = uma ação a menos naquele turno.',
  },
  {
    id: 'atordoado',
    nome: 'Atordoado',
    nomeEn: 'Stunned',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: true,
    resumo:
      'Perde ações que recuperaria, igual ao valor. Diferente de Lento: consome também a duração, não repete todo turno.',
  },
  {
    id: 'acelerado',
    nome: 'Acelerado',
    nomeEn: 'Quickened',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: false,
    resumo:
      'Ganha uma ação extra no turno, mas restrita aos usos definidos pelo efeito que concedeu a condição.',
  },
  {
    id: 'enfraquecido',
    nome: 'Enfraquecido',
    nomeEn: 'Enfeebled',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Combate',
    temValor: true,
    resumo:
      'Penaliza testes e DCs baseados em Força, igual ao valor. Afeta ataques corpo-a-corpo com Força.',
  },
  {
    id: 'estupefato',
    nome: 'Estupefato',
    nomeEn: 'Stupefied',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Percepção',
    temValor: true,
    resumo:
      'Penaliza testes/DCs de Inteligência, Sabedoria e Carisma. Pode atrapalhar conjuração (teste plano para não falhar).',
  },
  {
    id: 'morrendo',
    nome: 'Morrendo',
    nomeEn: 'Dying',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Vitalidade',
    temValor: true,
    resumo:
      'Inconsciente e à beira da morte. A cada turno faz um teste de recuperação. Ao chegar a Morrendo 4, normalmente morre.',
  },
  {
    id: 'ferido',
    nome: 'Ferido',
    nomeEn: 'Wounded',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Vitalidade',
    temValor: true,
    resumo:
      'Aumenta o valor de Morrendo inicial em quedas futuras. Cresce toda vez que você sai de Morrendo sem tratamento.',
  },
  {
    id: 'dano-persistente',
    nome: 'Dano Persistente',
    nomeEn: 'Persistent Damage',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Vitalidade',
    temValor: true,
    resumo:
      'Sofre o dano no fim de cada turno e faz um teste plano DC 15 para encerrar. Uma ação de ajuda pode facilitar o teste.',
  },
  {
    id: 'enjoado',
    nome: 'Enjoado',
    nomeEn: 'Sickened',
    source: GM_CORE_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    categoria: 'Vitalidade',
    temValor: true,
    resumo:
      'Penalidade em testes e DCs igual ao valor. Não pode beber nem comer; pode gastar ações vomitando para reduzir.',
  },
];

export const categorias: (Categoria | 'Todas')[] = [
  'Todas',
  'Combate',
  'Movimento',
  'Percepção',
  'Vitalidade',
];

// Dicas — separadas por perfil de usuário (Game Master / Jogador).
// A tela /dicas troca o conteúdo conforme o perfil logado (requisito opcional: perfis de usuário).

import type { EditorialMeta } from './editorial';

export type Perfil = 'gm' | 'jogador';

export type Tip = EditorialMeta & {
  id: string;
  titulo: string;
  perfil: Perfil;
  resumo: string;
};

const TIP_SOURCE = 'GM Core / Player Core (Remaster) — boas práticas editoriais';
const REVIEWED = '2026-07-12';

export const tips: Tip[] = [
  // ---- Game Master ----
  {
    id: 'construindo-encontros',
    titulo: 'Construindo encontros',
    perfil: 'gm',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Pathfinder 2e usa orçamento de XP por criatura para calibrar dificuldade. Um encontro Extremo é raro e perigoso: use com cuidado e dê ao grupo espaço para se preparar.',
  },
  {
    id: 'npcs-unicos',
    titulo: 'NPCs únicos',
    perfil: 'gm',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Dê a cada NPC importante uma motivação clara. Basta que ele queira algo que conflite com os PJs para a cena ganhar tração — mecânica vem depois.',
  },
  {
    id: 'ritmo-da-sessao',
    titulo: 'Ritmo da sessão',
    perfil: 'gm',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Alterne combate, mistério e exploração. Uma sessão só de combate cansa; varie a proporção conforme a mesa para manter o grupo engajado.',
  },
  {
    id: 'preparando-aventuras',
    titulo: 'Preparando aventuras',
    perfil: 'gm',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Prepare situações, não roteiros. Liste o que os inimigos querem e deixe as ações dos jogadores importarem — evita o efeito de "trilho".',
  },
  // ---- Jogador ----
  {
    id: 'economia-de-acoes',
    titulo: 'Economia de ações',
    perfil: 'jogador',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Cada personagem tem 3 ações por turno. Atacar 3 vezes raramente é ótimo: o 2º e o 3º ataque têm penalidade (MAP). Considere mover, apoiar ou usar perícia.',
  },
  {
    id: 'terceira-acao',
    titulo: 'A terceira ação',
    perfil: 'jogador',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Antes de gastar o último ataque, veja se há uma 3ª ação melhor: Derrubar, Fintar, Demoralizar, Ajudar, mover para flanco ou preparar o próximo turno.',
  },
  {
    id: 'plano-b',
    titulo: 'Sempre tenha um Plano B',
    perfil: 'jogador',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Chegue no seu turno com um plano A e um B. Se a primeira ação falhar ou o alvo sair de alcance, você já sabe o que fazer sem travar a mesa.',
  },
  {
    id: 'reacao',
    titulo: 'Você tem uma reação',
    perfil: 'jogador',
    source: TIP_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Conheça o gatilho da reação da sua classe. Muitos jogadores esquecem que têm uma reação por rodada que pode mudar o combate.',
  },
];

export const dicaDoDia = tips.find((t) => t.id === 'economia-de-acoes')!;

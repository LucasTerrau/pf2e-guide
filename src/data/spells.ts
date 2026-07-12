// Magias — tela /magias. Schema Remaster (traditions[] em vez de tradição única,
// traits em vez de escola Legacy — o Remaster removeu escolas de magia).
// Conteúdo verificado contra o Archives of Nethys (2e.aonprd.com) em 12/07/2026.

import type { EditorialMeta } from './editorial';

export type Tradition = 'Arcane' | 'Divine' | 'Occult' | 'Primal';

export type SpellDefense =
  | 'AC'
  | 'Fortitude'
  | 'Reflex'
  | 'Will'
  | 'basic-Fortitude'
  | 'basic-Reflex'
  | 'basic-Will'
  | 'none';

export type SpellActionCost = 1 | 2 | 3 | 'reaction' | 'variable' | 'free';

export type Spell = EditorialMeta & {
  id: string;
  nome: string;
  nomeEn: string;
  traditions: Tradition[];
  rank: number;
  isCantrip: boolean;
  isFocusSpell: boolean;
  traits: string[];
  actions: SpellActionCost;
  range?: string;
  targets?: string;
  area?: string;
  defense: SpellDefense;
  duration?: string;
  sustain: boolean;
  resumo: string;
  quandoUsar: string;
  erroComum: string;
  heightening?: { text: string };
};

const AON_SOURCE = 'Player Core (Remaster) — Archives of Nethys';
const REVIEWED = '2026-07-12';

export const spells: Spell[] = [
  {
    id: 'fireball',
    nome: 'Bola de Fogo',
    nomeEn: 'Fireball',
    traditions: ['Arcane', 'Primal'],
    rank: 3,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Concentrate', 'Fire', 'Manipulate'],
    actions: 2,
    range: '500 pés',
    area: 'Explosão de 20 pés',
    defense: 'basic-Reflex',
    duration: 'Instantânea',
    sustain: false,
    resumo:
      'Uma bola de fogo explode em uma área designada, causando 6d6 de dano de fogo a todas as criaturas dentro do raio.',
    quandoUsar:
      'Use contra grupos de inimigos agrupados. Verifique aliados na área — o teste de Reflexos é básico (sucesso crítico = sem dano, sucesso = metade).',
    erroComum:
      'Esquecer que aliados dentro da explosão também sofrem o teste de Reflexos. Posicionamento importa antes de conjurar.',
    heightening: { text: 'O dano aumenta em 2d6 para cada rank acima do 3º.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'curar-ferimentos',
    nome: 'Curar Ferimentos',
    nomeEn: 'Heal',
    traditions: ['Divine', 'Primal'],
    rank: 1,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Healing', 'Manipulate', 'Vitality'],
    actions: 'variable',
    range: 'Toque (1 ação) ou 30 pés (2 ações); emanação de 30 pés (3 ações)',
    targets: '1 criatura viva ou morta-viva disposta, ou todas na emanação (versão de 3 ações)',
    defense: 'none',
    duration: 'Instantânea',
    sustain: false,
    resumo:
      'Restaura 1d8 pontos de vida de uma criatura viva ao toque, ou em área maior conforme o número de ações gastas. Fere mortos-vivos em vez de curar.',
    quandoUsar:
      'Escolha a versão de 1 ação para curar rápido no meio do combate; 2 ações para alcance e mais cura; 3 ações quando vários aliados próximos precisam de cura ao mesmo tempo.',
    erroComum:
      'Contra mortos-vivos, Curar Ferimentos causa dano de vitalidade e concede a eles um teste de Fortitude básico — não é cura nesse caso.',
    heightening: { text: 'A cura ou o dano aumentam em 1d8 (mais 8 na versão de 2 ações) para cada rank acima do 1º.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'voo',
    nome: 'Voo',
    nomeEn: 'Fly',
    traditions: ['Arcane', 'Divine', 'Occult', 'Primal'],
    rank: 4,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Concentrate', 'Manipulate'],
    actions: 2,
    range: 'Toque',
    targets: '1 criatura',
    defense: 'none',
    duration: '5 minutos',
    sustain: false,
    resumo:
      'O alvo ganha Deslocamento de voo igual ao seu Deslocamento (mínimo 20 pés) pela duração, podendo mover-se livremente no ar.',
    quandoUsar: 'Prepare antes de encontros com terreno vertical ou perigos no chão (lava, armadilhas, fossos).',
    erroComum: 'Esquecer que a duração é curta (5 minutos) — não é adequada para viagens longas sem heightening.',
    heightening: { text: 'Em rank 7, a duração aumenta para 1 hora.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'escudo-arcano',
    nome: 'Escudo',
    nomeEn: 'Shield',
    traditions: ['Arcane', 'Divine', 'Occult'],
    rank: 1,
    isCantrip: true,
    isFocusSpell: false,
    traits: ['Cantrip', 'Concentrate', 'Force'],
    actions: 1,
    range: 'Pessoal',
    defense: 'none',
    duration: 'Até o início do seu próximo turno',
    sustain: false,
    resumo:
      'Cria um escudo de força que conta como Erguer Escudo (+1 de CA) sem ocupar uma mão, e permite usar Bloqueio de Escudo (Dureza 5) contra qualquer ataque, mesmo mágico.',
    quandoUsar: 'Cantrip sempre disponível — use no início de um turno defensivo ou reativamente antes de sofrer um golpe grande.',
    erroComum: 'Usar Bloqueio de Escudo encerra a magia e ela não pode ser conjurada de novo por 10 minutos.',
    heightening: { text: 'A cada 2 ranks acima do cantrip, a Dureza do escudo aumenta em 5.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'maos-flamejantes',
    nome: 'Respiro de Fogo',
    nomeEn: 'Breathe Fire',
    traditions: ['Arcane', 'Primal'],
    rank: 1,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Concentrate', 'Fire', 'Manipulate'],
    actions: 2,
    range: 'Pessoal',
    area: 'Cone de 15 pés',
    defense: 'basic-Reflex',
    duration: 'Instantânea',
    sustain: false,
    resumo:
      'Um cone de chamas parte de suas mãos, causando 2d6 de dano de fogo às criaturas na área. Ótimo contra grupos próximos.',
    quandoUsar: 'Use quando vários inimigos fracos estiverem agrupados à sua frente logo no início do combate.',
    erroComum: 'É um cone que parte de você — aliados à sua frente também entram na área.',
    heightening: { text: 'O dano aumenta em 2d6 para cada rank acima do 1º.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'detectar-magia',
    nome: 'Detectar Magia',
    nomeEn: 'Detect Magic',
    traditions: ['Arcane', 'Divine', 'Occult', 'Primal'],
    rank: 1,
    isCantrip: true,
    isFocusSpell: false,
    traits: ['Cantrip', 'Concentrate', 'Detection', 'Manipulate'],
    actions: 2,
    area: 'Emanação de 30 pés',
    defense: 'none',
    duration: 'Instantânea',
    sustain: false,
    resumo:
      'Revela a presença ou ausência de magia na área. Cantrip essencial de exploração para encontrar itens e efeitos ocultos.',
    quandoUsar: 'Use como atividade de exploração antes de entrar em uma sala nova ou ao investigar um item suspeito.',
    erroComum: 'Só diz se há magia, não o quê — em rank 3 revela o rank do efeito mais forte, e em rank 4 localiza a fonte.',
    heightening: { text: 'Rank 3 revela o rank do efeito mais poderoso; rank 4 também localiza a fonte num cubo de 1,5 m.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'invisibilidade',
    nome: 'Invisibilidade',
    nomeEn: 'Invisibility',
    traditions: ['Arcane', 'Occult'],
    rank: 2,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Illusion', 'Manipulate', 'Subtle'],
    actions: 2,
    range: 'Toque',
    targets: '1 criatura',
    defense: 'none',
    duration: '10 minutos',
    sustain: false,
    resumo:
      'Torna o alvo indetectável para todas as criaturas. Cuidado: não significa que ninguém saiba sua posição — quem procura ainda pode encontrar o alvo como oculto (hidden).',
    quandoUsar: 'Use para escapar, se infiltrar ou preparar um ataque furtivo — não como defesa passiva num combate já iniciado.',
    erroComum: 'A magia termina após uma ação hostil (na versão base). O alvo continua vulnerável a quem já sabe onde ele está.',
    heightening: { text: 'Em rank 4, a duração passa a 1 minuto e a magia não termina mais ao usar uma ação hostil.' },
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'bencao',
    nome: 'Bênção',
    nomeEn: 'Bless',
    traditions: ['Divine', 'Occult'],
    rank: 1,
    isCantrip: false,
    isFocusSpell: false,
    traits: ['Aura', 'Concentrate', 'Manipulate', 'Mental'],
    actions: 2,
    area: 'Emanação de 15 pés (pode crescer ao sustentar)',
    defense: 'none',
    duration: '1 minuto',
    sustain: true,
    resumo:
      'Cria uma aura que dá +1 de bônus de status aos ataques dos aliados na área. Bônus pequenos mudam graus de sucesso — +1 importa.',
    quandoUsar: 'Conjure no início de um combate em grupo, antes das trocas de golpe começarem, para maximizar o valor do bônus.',
    erroComum: 'Bônus de status não acumula com outros bônus de status (como o de uma magia igual de um segundo Clérigo).',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
];

export const traditionLabels: Record<Tradition, string> = {
  Arcane: 'Arcano',
  Divine: 'Divino',
  Occult: 'Oculto',
  Primal: 'Primordial',
};

export const traditions: (Tradition | 'Todas')[] = ['Todas', 'Arcane', 'Divine', 'Occult', 'Primal'];

export const getSpell = (id: string) => spells.find((s) => s.id === id);

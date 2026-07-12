export type LessonQuestion = {
  prompt: string;
  options: { value: string; label: string }[];
  answer: string;
  explanation: string;
};

import type { Ruleset } from './editorial';

export type Lesson = {
  id: string;
  order: number;
  title: string;
  command: string;
  summary: string;
  objective: string;
  minutes: number;
  xp: number;
  prerequisite?: string;
  sections: { title: string; body: string; example?: string }[];
  question: LessonQuestion;
  source: string;
  ruleset: Ruleset;
  reviewedAt: string;
  scenarioIds?: string[];
};

const REVIEWED = '2026-07-12';

export const lessons: Lesson[] = [
  {
    id: 'checks-graus',
    order: 1,
    title: 'Checks e quatro graus de sucesso',
    command: 'learn checks --degrees',
    summary: 'Aprenda a montar um teste e interpretar sucesso crítico, sucesso, falha e falha crítica.',
    objective: 'Ao terminar, você consegue comparar d20 + modificador com uma DC e identificar o grau de sucesso.',
    minutes: 7,
    xp: 100,
    sections: [
      {
        title: 'A fórmula central',
        body: 'A maior parte do sistema usa d20 + modificador contra uma Classe de Dificuldade (DC). O modificador já reúne atributo, proficiência e outros bônus ou penalidades aplicáveis.',
        example: 'Você rola 13 e tem +7. Resultado total: 20. Contra DC 18, isso é sucesso.',
      },
      {
        title: 'Os quatro resultados',
        body: 'Resultado igual ou maior que a DC é sucesso. Dez ou mais acima é sucesso crítico. Abaixo da DC é falha. Dez ou mais abaixo é falha crítica.',
      },
      {
        title: 'O efeito do 20 e do 1',
        body: 'Um 20 natural melhora o grau de sucesso em um passo. Um 1 natural piora em um passo. Eles não substituem a comparação com a DC.',
      },
    ],
    question: {
      prompt: 'Você obtém total 27 contra DC 17. Qual é o grau?',
      options: [
        { value: 'sucesso', label: 'Sucesso' },
        { value: 'critico', label: 'Sucesso crítico' },
        { value: 'falha', label: 'Falha' },
      ],
      answer: 'critico',
      explanation: '27 é exatamente 10 acima de 17, portanto o resultado é um sucesso crítico.',
    },
    source: 'Player Core — Checks e Degrees of Success (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'tres-acoes',
    order: 2,
    title: 'Economia de três ações',
    command: 'learn actions --three-action',
    summary: 'Monte turnos sem travar e entenda por que três ataques quase nunca são a melhor escolha.',
    objective: 'Ao terminar, você consegue propor um turno de três ações e reconhecer o efeito da MAP.',
    minutes: 8,
    xp: 120,
    prerequisite: 'checks-graus',
    sections: [
      {
        title: 'Seu orçamento',
        body: 'No início do turno, normalmente você recebe três ações e uma reação disponível até o início do próximo turno. Atividades podem custar uma, duas ou três ações.',
      },
      {
        title: 'Penalidade de ataques múltiplos',
        body: 'A MAP afeta o segundo e o terceiro ataque do turno. Por isso, mover, erguer escudo, demoralizar, fintar ou preparar uma posição costuma valer mais que um terceiro ataque impreciso.',
        example: 'Passo Largo → Golpe → Erguer Escudo é um turno completo, claro e seguro.',
      },
      {
        title: 'Plano A e Plano B',
        body: 'Antes do seu turno, escolha um objetivo e uma alternativa. Se o alvo cair ou sair do alcance, você não precisa reconstruir o turno do zero.',
      },
    ],
    question: {
      prompt: 'Qual turno normalmente evita uma terceira tentativa com MAP alta?',
      options: [
        { value: 'aaa', label: 'Golpe → Golpe → Golpe' },
        { value: 'move-hit-shield', label: 'Passo Largo → Golpe → Erguer Escudo' },
        { value: 'wait', label: 'Não realizar ações' },
      ],
      answer: 'move-hit-shield',
      explanation: 'O turno usa mobilidade, um ataque e defesa, sem apostar tudo em um terceiro ataque penalizado.',
    },
    source: 'Player Core — Encounters, Actions e Multiple Attack Penalty (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'ler-ficha',
    order: 3,
    title: 'Como ler sua ficha',
    command: 'inspect character-sheet --basic',
    summary: 'Localize CA, Percepção, salvamentos, perícias, ataques, ações e reações.',
    objective: 'Ao terminar, você sabe onde procurar os números mais usados e consegue preparar um cartão de turno.',
    minutes: 9,
    xp: 130,
    prerequisite: 'tres-acoes',
    sections: [
      {
        title: 'Defesas e iniciativa',
        body: 'CA protege contra ataques. Fortitude, Reflexos e Vontade resistem a efeitos. Percepção costuma ser usada para iniciativa, mas uma perícia diferente pode ser apropriada conforme a abordagem.',
      },
      {
        title: 'Ataques e perícias',
        body: 'Anote o bônus de ataque principal, dano, alcance e traits importantes. Separe também duas ou três perícias que oferecem ações úteis no combate.',
      },
      {
        title: 'Seu cartão de turno',
        body: 'Registre: ação de aproximação, ação principal, terceira ação, reação, recurso limitado e um plano B. Isso reduz muito o tempo de decisão.',
        example: 'PLANO A: aproximar e atacar. PLANO B: Demoralizar e proteger o aliado. REAÇÃO: Reactive Strike.',
      },
    ],
    question: {
      prompt: 'Qual informação deve ficar em destaque para não esquecer fora do seu turno?',
      options: [
        { value: 'reaction', label: 'O gatilho da sua reação' },
        { value: 'hair', label: 'A cor do cabelo' },
        { value: 'coins', label: 'O valor de cada moeda' },
      ],
      answer: 'reaction',
      explanation: 'Reações acontecem fora do seu turno; conhecer o gatilho evita perder oportunidades importantes.',
    },
    source: 'Player Core — Character Sheet, Defenses e Actions (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
  },
  {
    id: 'proficiencia',
    order: 4,
    title: 'Proficiência e seus ranks',
    command: 'learn proficiency --ranks',
    summary: 'Entenda os cinco ranks de proficiência e como cada um altera seus modificadores.',
    objective: 'Ao terminar, você consegue calcular um modificador somando nível, atributo e o bônus do rank de proficiência.',
    minutes: 7,
    xp: 135,
    prerequisite: 'ler-ficha',
    sections: [
      {
        title: 'Os cinco ranks',
        body: 'Todo teste relevante (perícias, salvamentos, ataques, CD de classe) usa um rank de proficiência: untrained, trained, expert, master ou legendary. O rank sobe através de escolhas de classe e antecedente, nunca automaticamente apenas por subir de nível.',
      },
      {
        title: 'Como o bônus é somado',
        body: 'Se você é untrained, o bônus de proficiência é +0 e o nível não entra na conta. A partir de trained, o bônus de proficiência passa a ser seu nível + 2 (trained), +4 (expert), +6 (master) ou +8 (legendary), somado ao modificador de atributo.',
        example: 'Personagem nível 5, Sabedoria +3, trained em Percepção: 5 + 2 + 3 = +10.',
      },
      {
        title: 'Por que isso importa',
        body: 'Como o bônus de proficiência só cresce com o nível quando você é trained ou melhor, ficar untrained em uma perícia importante faz você ficar cada vez mais atrás da DC esperada conforme sobe de nível.',
      },
    ],
    question: {
      prompt: 'Personagem nível 8, Destreza +4, expert em Acrobatics. Qual o modificador total?',
      options: [
        { value: 'mais16', label: '+16' },
        { value: 'mais14', label: '+14' },
        { value: 'mais12', label: '+12' },
      ],
      answer: 'mais16',
      explanation: 'Expert soma nível + 4 (8 + 4 = 12) ao modificador de Destreza (+4), totalizando +16.',
    },
    source: 'Player Core — Proficiency (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-proficiencia'],
  },
  {
    id: 'bonus-penalidades',
    order: 5,
    title: 'Bônus e penalidades: tipos e acúmulo',
    command: 'learn modifiers --stacking',
    summary: 'Diferencie bônus de item, status e circunstância, e aprenda a regra de não acúmulo do mesmo tipo.',
    objective: 'Ao terminar, você consegue somar corretamente múltiplos bônus e penalidades em um mesmo teste.',
    minutes: 7,
    xp: 140,
    prerequisite: 'proficiencia',
    sections: [
      {
        title: 'Três tipos de bônus',
        body: 'Bônus de circunstância vêm da situação (cobertura, Erguer Escudo). Bônus de item vêm de equipamento, mundano ou mágico. Bônus de status vêm de magias e outros efeitos que concedem uma condição benéfica, geralmente temporária.',
      },
      {
        title: 'A regra de não acúmulo',
        body: 'Bônus de tipos diferentes se somam todos. Mas dois bônus do mesmo tipo não se acumulam: você usa apenas o maior deles. O mesmo vale para penalidades tipadas — usa-se apenas a pior.',
        example: '+1 de circunstância (escudo) e +1 de status (heroísmo) se somam (+2 no total). Já dois bônus de circunstância diferentes não se somam entre si; vale apenas o maior.',
      },
      {
        title: 'A exceção das penalidades sem tipo',
        body: 'Penalidades sem tipo (untyped) sempre se acumulam entre si, ao contrário das tipadas. Além disso, um bônus e uma penalidade do mesmo tipo podem coexistir no mesmo teste — ambos se aplicam.',
      },
    ],
    question: {
      prompt: 'Você tem +2 de circunstância (flanqueamento) e +1 de circunstância (talento) aplicáveis ao mesmo ataque. Qual o total?',
      options: [
        { value: 'mais3', label: '+3' },
        { value: 'mais2', label: '+2' },
        { value: 'mais1', label: '+1' },
      ],
      answer: 'mais2',
      explanation: 'Bônus do mesmo tipo não se acumulam: você usa apenas o maior dos dois, ou seja, +2.',
    },
    source: 'Player Core — Bonuses and Penalties (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-bonus-penalidades'],
  },
  {
    id: 'map-avancada',
    order: 6,
    title: 'MAP avançada: valores e armas ágeis',
    command: 'learn combat --map-advanced',
    summary: 'Vá além do básico da MAP: valores exatos, o efeito de armas ágeis e ataques à distância.',
    objective: 'Ao terminar, você consegue prever a penalidade exata do seu segundo e terceiro ataque em qualquer turno.',
    minutes: 7,
    xp: 145,
    prerequisite: 'bonus-penalidades',
    sections: [
      {
        title: 'Os valores padrão',
        body: 'Ao repetir uma ação com o traço attack no mesmo turno, o segundo ataque recebe -5 e o terceiro (ou mais) recebe -10. Isso vale tanto para ataques corpo a corpo quanto à distância — a MAP não distingue os dois.',
      },
      {
        title: 'Armas ágeis',
        body: 'Armas com o traço agile reduzem a penalidade: -4 no segundo ataque e -8 no terceiro, em vez de -5/-10. Trocar de arma no meio do turno não reseta a MAP; ela é cumulativa por turno, não por arma usada.',
        example: 'Com uma adaga (arma ágil), seu terceiro ataque no turno leva -8 em vez de -10.',
      },
      {
        title: 'Quando vale a pena',
        body: 'Como a penalidade recai sobre o d20 e não sobre o dano, um terceiro ataque com -10 costuma ter chance de acerto baixa. Avalie se uma ação diferente (recuar, Demoralizar, Ajudar) rende mais no turno do que insistir em atacar.',
      },
    ],
    question: {
      prompt: 'Com uma espada curta (arma ágil), qual a penalidade do terceiro ataque no mesmo turno?',
      options: [
        { value: 'menos10', label: '-10' },
        { value: 'menos8', label: '-8' },
        { value: 'menos4', label: '-4' },
      ],
      answer: 'menos8',
      explanation: 'Armas ágeis reduzem a MAP do terceiro ataque em diante para -8, em vez do -10 padrão.',
    },
    source: 'Player Core — Multiple Attack Penalty e Agile (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-map-avancada'],
  },
  {
    id: 'movimento-espaco',
    order: 7,
    title: 'Movimento e espaço',
    command: 'learn movement --space',
    summary: 'Domine Passo Largo, Passo Curto e Salto, entenda alcance (reach) e monte um flanqueamento correto.',
    objective: 'Ao terminar, você sabe escolher entre as ações de movimento e reconhece quando um flanqueamento é válido.',
    minutes: 8,
    xp: 150,
    prerequisite: 'map-avancada',
    sections: [
      {
        title: 'Passo Largo, Passo Curto e Salto',
        body: 'Passo Largo (Stride, uma ação) move você até sua Velocidade. Passo Curto (Step, uma ação) move apenas 5 pés, mas não provoca reações baseadas em movimento (como Reactive Strike) e não pode ser usado em terreno difícil; exige Velocidade de pelo menos 10 pés. Salto (Leap, uma ação) é um pulo curto: até 10 pés horizontais com Velocidade 15+, ou até 15 pés com Velocidade 30+.',
        example: 'Cercado por um inimigo perigoso, um Passo Curto para longe evita provocar a reação que um Passo Largo provocaria.',
      },
      {
        title: 'Alcance (reach)',
        body: 'Criaturas Pequenas e Médias têm alcance padrão de 5 pés; criaturas Grandes costumam ter 10 pés. Uma arma com o traço reach estende seu alcance de ataque, e esse alcance também conta para determinar flanqueamento.',
      },
      {
        title: 'Como se forma um flanqueamento',
        body: 'Você e um aliado flanqueiam um inimigo quando estão em lados ou cantos opostos dele, ambos conseguem agir, ambos podem fazer um ataque corpo a corpo (com arma ou desarmado) e ambos têm o inimigo dentro do alcance. O alvo flanqueado fica desprevenido contra ataques corpo a corpo vindos dos flanqueadores.',
      },
    ],
    question: {
      prompt: 'Qual ação de movimento não provoca reações baseadas em movimento, como Reactive Strike?',
      options: [
        { value: 'stride', label: 'Passo Largo (Stride)' },
        { value: 'step', label: 'Passo Curto (Step)' },
        { value: 'leap', label: 'Salto (Leap)' },
      ],
      answer: 'step',
      explanation: 'Passo Curto move apenas 5 pés mas, ao contrário de Passo Largo e Salto, não provoca reações baseadas em movimento.',
    },
    source: 'Player Core — Movement, Step, Leap e Flanking (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-movimento-espaco'],
  },
  {
    id: 'ca-salvamentos',
    order: 8,
    title: 'CA e salvamentos',
    command: 'learn defenses --saves',
    summary: 'Entenda CA e os três salvamentos, e quando cada um é testado.',
    objective: 'Ao terminar, você identifica corretamente se um efeito pede CA, Fortitude, Reflexos ou Vontade.',
    minutes: 6,
    xp: 155,
    prerequisite: 'movimento-espaco',
    sections: [
      {
        title: 'CA é passiva',
        body: 'CA é a defesa contra a maioria dos ataques: quem ataca rola contra a sua CA. Você não rola nada; sua CA funciona como uma DC fixa (10 + proficiência + Destreza, mais outros bônus e penalidades aplicáveis).',
      },
      {
        title: 'Os três salvamentos',
        body: 'Fortitude (Constituição) resiste a efeitos que debilitam o corpo, como veneno e doença. Reflexos (Destreza) resiste a perigos súbitos ou em área, como armadilhas e explosões. Vontade (Sabedoria) resiste a efeitos mentais, como medo e ilusões.',
      },
      {
        title: 'Quem rola o quê',
        body: 'Ao contrário da maioria dos testes, em um salvamento é o alvo do efeito quem rola o d20, contra uma DC definida por quem criou o efeito. Todo personagem é ao menos trained em cada um dos três salvamentos.',
        example: 'Uma armadilha de fogo pede um salvamento de Reflexos contra a DC da armadilha; você rola, não o mestre.',
      },
    ],
    question: {
      prompt: 'Uma nuvem de veneno inalado pede qual salvamento?',
      options: [
        { value: 'fortitude', label: 'Fortitude' },
        { value: 'reflexos', label: 'Reflexos' },
        { value: 'vontade', label: 'Vontade' },
      ],
      answer: 'fortitude',
      explanation: 'Veneno afeta o corpo, então é resistido com um salvamento de Fortitude.',
    },
    source: 'Player Core — Saving Throws e Defenses (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-ca-salvamentos'],
  },
  {
    id: 'dying-recuperacao',
    order: 9,
    title: 'Dying, Wounded e recuperação',
    command: 'learn conditions --dying',
    summary: 'Entenda a condição Morrendo (Dying), o teste de recuperação e como Ferido (Wounded) cresce a cada recaída.',
    objective: 'Ao terminar, você consegue narrar corretamente uma queda a 0 PV e os testes de recuperação seguintes.',
    minutes: 8,
    xp: 160,
    prerequisite: 'ca-salvamentos',
    sections: [
      {
        title: 'Chegando a 0 PV',
        body: 'Ao cair a 0 Pontos de Vida, você geralmente fica com a condição Morrendo 1 (mais se o golpe foi crítico) e Inconsciente. Morrendo sempre tem um valor; se esse valor chegar a Morrendo 4, você morre.',
      },
      {
        title: 'O teste de recuperação',
        body: 'No início de cada um dos seus turnos enquanto está Morrendo, você faz um teste de recuperação: um flat check contra DC 10 + seu valor atual de Morrendo. Sucesso crítico reduz Morrendo em 2; sucesso reduz em 1; falha aumenta em 1; falha crítica aumenta em 2.',
        example: 'Morrendo 2: a DC do teste de recuperação é 12. Um sucesso simples leva o valor a Morrendo 1.',
      },
      {
        title: 'De Morrendo para Ferido',
        body: 'Sempre que você perde a condição Morrendo (por estabilizar ou por recuperar Pontos de Vida), você ganha Ferido 1, ou aumenta seu valor de Ferido em 1 se já o tiver. Se cair a 0 PV de novo enquanto está Ferido, o novo valor de Morrendo já começa aumentado pelo seu valor de Ferido — por isso recaídas sucessivas ficam cada vez mais perigosas.',
      },
    ],
    question: {
      prompt: 'Um personagem está com Ferido 2 quando cai a 0 PV de novo. O que acontece com o valor inicial de Morrendo?',
      options: [
        { value: 'ignora', label: 'Começa em Morrendo 1; Ferido não interfere' },
        { value: 'soma', label: 'Começa aumentado em 2 pelo valor de Ferido' },
        { value: 'morre', label: 'Vai direto para Morrendo 4 e ele morre' },
      ],
      answer: 'soma',
      explanation: 'Ao ganhar Morrendo enquanto está Ferido, o valor de Morrendo é aumentado pelo valor atual de Ferido, tornando quedas repetidas cada vez mais letais.',
    },
    source: 'Player Core — Dying, Wounded e Recovery Checks (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-dying-recuperacao'],
  },
  {
    id: 'pericias-acoes',
    order: 10,
    title: 'Perícias como ações',
    command: 'learn skills --actions',
    summary: 'Compare Recordar Conhecimento, Ajudar, Demoralizar e Tratar Ferimentos, e quando cada uma compensa.',
    objective: 'Ao terminar, você sabe escolher entre essas quatro ações de perícia conforme a situação de combate ou exploração.',
    minutes: 9,
    xp: 165,
    prerequisite: 'dying-recuperacao',
    sections: [
      {
        title: 'Recordar Conhecimento e Ajudar',
        body: 'Recordar Conhecimento (Recall Knowledge, uma ação) usa uma perícia apropriada para lembrar informação sobre uma criatura ou situação, com DC definida pelo mestre. Ajudar (Aid) exige preparação: você usa uma ação no seu turno para se posicionar, e depois gasta uma reação para ajudar um aliado; a DC típica é 15, e um sucesso crítico concede +2 de circunstância (+3 se master, +4 se legendary na perícia usada) ao teste do aliado, enquanto um sucesso concede +1.',
      },
      {
        title: 'Demoralizar',
        body: 'Demoralizar (uma ação, traços auditory, concentrate, emotion, fear, mental) usa Intimidação contra a DC de Vontade do alvo, a até 30 pés. Sucesso crítico deixa o alvo Amedrontado 2; sucesso deixa Amedrontado 1. Se o alvo não entende seu idioma, você sofre -4 de circunstância. Depois da tentativa, o alvo fica imune a novas tentativas suas por 10 minutos.',
        example: 'Demoralizar um inimigo relevante antes de atacar reduz os bônus dele por alguns turnos, mesmo sem gastar sua ação em um ataque direto.',
      },
      {
        title: 'Tratar Ferimentos',
        body: 'Tratar Ferimentos (Treat Wounds) exige Medicina treinada e um kit de cura, e leva 10 minutos para tratar uma criatura ferida. A DC base é 15 (trained), podendo usar DC 20, 30 ou 40 nos ranks superiores para curar mais. Sucesso restaura 2d8 PV e remove Ferido; sucesso crítico restaura 4d8 PV e remove Ferido; falha crítica causa 1d8 de dano. Depois, o alvo fica imune a novas tentativas por 1 hora.',
      },
    ],
    question: {
      prompt: 'Você Demoraliza um inimigo com sucesso crítico. Qual condição ele recebe?',
      options: [
        { value: 'amedrontado1', label: 'Amedrontado 1' },
        { value: 'amedrontado2', label: 'Amedrontado 2' },
        { value: 'desprevenido', label: 'Desprevenido' },
      ],
      answer: 'amedrontado2',
      explanation: 'Um sucesso crítico em Demoralizar aplica Amedrontado 2, o dobro do efeito de um sucesso simples.',
    },
    source: 'Player Core — Skill Actions: Recall Knowledge, Aid, Demoralize e Treat Wounds (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-pericias-acoes'],
  },
  {
    id: 'condicoes-visao-geral',
    order: 11,
    title: 'Condições: visão geral',
    command: 'learn conditions --overview',
    summary: 'Veja como interpretar condições em geral e como algumas se encadeiam, como Caído (Prone) e Desprevenido (Off-Guard).',
    objective: 'Ao terminar, você consegue ler qualquer condição nova e prever como ela se relaciona com outras que já conhece.',
    minutes: 7,
    xp: 170,
    prerequisite: 'pericias-acoes',
    sections: [
      {
        title: 'Como ler uma condição',
        body: 'A maioria das condições tem um efeito fixo (ex: Desprevenido dá -2 de circunstância na CA) ou um valor que pode aumentar ou diminuir (ex: Amedrontado X, Ferido X). Quando o texto de uma condição referencia outra, ela está te dizendo que as duas se acumulam ou se disparam mutuamente.',
      },
      {
        title: 'Um exemplo de encadeamento: Caído',
        body: 'A condição Caído (Prone) deixa você Desprevenido e aplica -2 de circunstância em rolagens de ataque. Enquanto Caído, só é possível usar as ações de movimento Rastejar ou Levantar-se. Caído não substitui Desprevenido: ele o concede como parte do próprio efeito.',
        example: 'Um inimigo Caído já está Desprevenido (pela própria condição Caído) mesmo sem estar sendo flanqueado.',
      },
      {
        title: 'Desprevenido tem múltiplas origens',
        body: 'Flanqueamento também concede Desprevenido, mas apenas contra ataques corpo a corpo dos flanqueadores. Já a condição Caído concede Desprevenido contra qualquer ataque. Sempre confira contra quais ataques ou testes uma condição específica se aplica antes de aplicar o efeito.',
      },
    ],
    question: {
      prompt: 'Um inimigo está Caído (Prone). Além da penalidade de -2 em ataques, que condição ele também tem?',
      options: [
        { value: 'desprevenido', label: 'Desprevenido' },
        { value: 'amedrontado', label: 'Amedrontado' },
        { value: 'ferido', label: 'Ferido' },
      ],
      answer: 'desprevenido',
      explanation: 'A condição Caído concede Desprevenido automaticamente, junto com -2 de circunstância em rolagens de ataque.',
    },
    source: 'Player Core — Conditions, Prone e Off-Guard (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-condicoes-visao-geral'],
  },
  {
    id: 'magia-fundamentos',
    order: 12,
    title: 'Fundamentos de magia',
    command: 'learn magic --fundamentals',
    summary: 'Panorama das tradições mágicas, elenco preparado vs. espontâneo, cantrips e magias de foco antes de entrar em detalhes de conjuração.',
    objective: 'Ao terminar, você reconhece as quatro tradições mágicas e distingue elenco preparado, espontâneo, cantrip e magia de foco.',
    minutes: 8,
    xp: 175,
    prerequisite: 'condicoes-visao-geral',
    sections: [
      {
        title: 'As quatro tradições',
        body: 'Toda magia pertence a uma das quatro tradições: arcana, divina, ocultista ou primordial. A tradição afeta, entre outras coisas, quais listas de magias uma classe pode acessar e contra qual DC certos efeitos anti-magia atuam.',
      },
      {
        title: 'Preparado vs. espontâneo',
        body: 'Conjuradores preparados (como clérigo, druida e mago) escolhem suas magias do dia durante a preparação matinal e as encaixam em espaços fixos. Conjuradores espontâneos (como bardo, oráculo e feiticeiro) mantêm um repertório menor de magias conhecidas e escolhem qual conjurar no momento, usando espaços de magia mais flexíveis.',
        example: 'Um mago prepara Bola de Fogo pela manhã e só pode conjurá-la enquanto tiver aquele espaço específico; um feiticeiro só precisa conhecer Bola de Fogo para conjurá-la sempre que quiser, desde que tenha algum espaço disponível.',
      },
      {
        title: 'Cantrips e magias de foco',
        body: 'Cantrips podem ser conjurados à vontade, sem gastar espaço, e são automaticamente aprimorados para metade do seu nível (arredondado para cima). Magias de foco custam 1 Ponto de Foco de uma reserva cujo máximo é o número de magias de foco conhecidas ou 3, o que for menor; a reserva é recuperada com a atividade Refocus (1 ponto por vez) ou totalmente após a preparação diária.',
      },
    ],
    question: {
      prompt: 'Como uma magia de foco é paga?',
      options: [
        { value: 'espaco', label: 'Gasta um espaço de magia comum' },
        { value: 'foco', label: 'Gasta 1 Ponto de Foco de uma reserva própria' },
        { value: 'gratis', label: 'Não tem custo algum' },
      ],
      answer: 'foco',
      explanation: 'Magias de foco usam uma reserva separada de Pontos de Foco, recuperável com Refocus, e não consomem espaços de magia comuns.',
    },
    source: 'Player Core — Magic Traditions, Prepared and Spontaneous Spells, Cantrips e Focus Spells (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    scenarioIds: ['aplicacao-magia-fundamentos'],
  },
];

export const getLesson = (id: string) => lessons.find((lesson) => lesson.id === id);

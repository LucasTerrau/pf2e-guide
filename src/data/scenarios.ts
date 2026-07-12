// Cenários interativos — motor de prática (cap. 9 do plano mestre).
// Cada cenário é uma decisão observável: setup, objetivo, estado e escolhas com feedback.

import type { EditorialMeta } from './editorial';

export type ScenarioType = 'diagnostico' | 'aplicacao' | 'recuperacao' | 'comparacao' | 'capstone';

export type ScenarioChoice = {
  id: string;
  label: string;
  isBest: boolean;
  feedback: string;
};

export type Scenario = EditorialMeta & {
  id: string;
  type: ScenarioType;
  title: string;
  command: string;
  setup: string;
  goal: string;
  state: string[];
  choices: ScenarioChoice[];
  conceptIds: string[];
  classId?: string;
  lessonId?: string;
  xp: number;
};

const AON_SOURCE = 'Player Core (Remaster) — Archives of Nethys';
const REVIEWED = '2026-07-12';

export const scenarios: Scenario[] = [
  // ---- Guerreiro (Fighter) ----
  {
    id: 'lab-guerreiro-01',
    type: 'aplicacao',
    title: 'Quando o Golpe Reativo dispara',
    command: '> scenario run guerreiro/reactive-strike-01',
    setup:
      'Você está adjacente a um arqueiro goblin, dentro do seu alcance. É o turno dele, e ele planeja recarregar e recuar antes de atirar.',
    goal: 'Escolher o momento certo para gastar sua única reação de Golpe Reativo nesta sequência.',
    state: [
      'Você está adjacente ao arqueiro goblin (dentro do seu alcance de 1 casa).',
      'No turno dele: primeiro ele puxa uma flecha do carcaz (ação de manipulação), ainda adjacente a você.',
      'Em seguida ele recua com a ação Passo — que não provoca reações.',
      'Por fim ele atira a flecha, já fora do seu alcance.',
      'Sua reação de Golpe Reativo está disponível e ainda não foi usada nesta rodada.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Usar Golpe Reativo quando ele puxa a flecha do carcaz, ainda adjacente a você.',
        isBest: true,
        feedback:
          'Correto. Puxar a flecha é uma ação de manipulação feita dentro do seu alcance — um gatilho válido do Golpe Reativo, e a única janela garantida antes dele escapar.',
      },
      {
        id: 'b',
        label: 'Esperar e reagir somente quando ele atirar a flecha.',
        isBest: false,
        feedback:
          'Tarde demais: o Passo já tirou ele do seu alcance sem abrir brecha, então quando ele atira já está fora de alcance e o ataque à distância não aciona sua reação.',
      },
      {
        id: 'c',
        label: 'Usar Golpe Reativo durante o Passo de recuo dele.',
        isBest: false,
        feedback:
          'A ação Passo é desenhada justamente para não provocar reações — mesmo saindo de uma casa adjacente, ela não conta como gatilho do Golpe Reativo.',
      },
      {
        id: 'd',
        label: 'Guardar a reação para o seu próprio turno, sem reagir agora.',
        isBest: false,
        feedback:
          'Reações não competem com as ações do seu turno — guardar essa reação sem motivo só desperdiça a única brecha que o goblin ofereceu nesta rodada.',
      },
    ],
    conceptIds: ['reactive-strike', 'trigger-manipulacao', 'step-sem-gatilho'],
    classId: 'guerreiro',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 60,
  },
  {
    id: 'lab-guerreiro-02',
    type: 'aplicacao',
    title: 'A terceira ação sob MAP',
    command: '> scenario run guerreiro/map-terceira-acao-01',
    setup:
      'Você já usou dois Golpes nesta rodada contra um orc quase morto. Um aliado ladino ataca logo depois de você, e um segundo inimigo se aproxima.',
    goal: 'Decidir a melhor 3ª ação da rodada, considerando o MAP e o que os aliados farão em seguida.',
    state: [
      'É a sua 3ª ação do turno.',
      'Você já fez dois Golpes: o primeiro acertou, o segundo (com -5 de MAP) também acertou.',
      'O orc está com apenas 4 PV restantes.',
      'Um terceiro Golpe sofreria -10 de MAP (sua arma não é ágil).',
      'Um aliado ladino está flanqueando o mesmo orc e age logo depois de você.',
      'Um segundo inimigo se aproxima, ainda a 2 quadrados de distância.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Terceiro Golpe (-10) no orc quase morto.',
        isBest: false,
        feedback:
          'Desperdício provável: com -10 sua chance de acerto é baixa, e o ladino tem boas chances de finalizar o orc de qualquer forma no turno dele.',
      },
      {
        id: 'b',
        label: 'Demoralizar o segundo inimigo que se aproxima, deixando-o Apavorado antes de chegar.',
        isBest: true,
        feedback:
          'Correto. Com o orc perto da morte e o ladino pronto para agir, a ação de maior valor esperado é preparar a próxima ameaça — Apavorado reduz o próximo ataque e a CD de resistência de quem está chegando.',
      },
      {
        id: 'c',
        label: 'Mover-se para manter os dois inimigos dentro do seu alcance de Golpe Reativo.',
        isBest: false,
        feedback:
          'É uma opção sólida, melhor que o terceiro Golpe fraco — mas Demoralizar tem efeito imediato e garantido, enquanto reposicionar depende do inimigo cooperar com o gatilho.',
      },
      {
        id: 'd',
        label: 'Não agir, guardando a ação para a próxima rodada.',
        isBest: false,
        feedback: 'Ações não acumulam entre rodadas — não gastar a 3ª ação é sempre pior que qualquer opção razoável acima.',
      },
    ],
    conceptIds: ['map', 'valor-esperado-de-acao', 'demoralizar'],
    classId: 'guerreiro',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 65,
  },
  {
    id: 'lab-guerreiro-03',
    type: 'comparacao',
    title: 'Arma e posição antes do combate',
    command: '> scenario run guerreiro/alcance-arma-01',
    setup: 'Antes de um combate contra três goblins arqueiros atrás de pilares, você escolhe sua arma e onde se posicionar.',
    goal: 'Comparar combinações de arma e posicionamento e escolher a que melhor controla o encontro.',
    state: [
      'Três goblins com arcos curtos, a 6 quadrados de distância, com cobertura parcial atrás de pilares.',
      'O acesso à sala é um corredor estreito de 1 quadrado de largura antes de abrir.',
      'Opções de arma disponíveis: lança (alcance), espada e escudo, ou machado grande (duas mãos, não ágil).',
    ],
    choices: [
      {
        id: 'a',
        label: 'Lança (alcance), parado no gargalo do corredor estreito.',
        isBest: true,
        feedback:
          'Correto. A lança amplia seu alcance de ameaça a 2 casas e o gargalo força qualquer goblin que queira passar a entrar nesse alcance — maximizando as chances de Golpe Reativo.',
      },
      {
        id: 'b',
        label: 'Espada e escudo, avançando para flanquear atrás dos pilares.',
        isBest: false,
        feedback:
          'Reduz o dano que você recebe, mas abandona o controle do gargalo: os goblins atiram livremente enquanto você atravessa o espaço aberto até os pilares.',
      },
      {
        id: 'c',
        label: 'Machado grande, avançando para eliminar um goblin rapidamente.',
        isBest: false,
        feedback:
          'Dano alto no primeiro golpe, mas por não ser ágil o MAP pesa mais nos ataques seguintes — e avançar sozinho tira você do gargalo, expondo-se aos outros dois arqueiros.',
      },
      {
        id: 'd',
        label: 'Ficar parado na entrada do corredor com uma arma sem alcance extra.',
        isBest: false,
        feedback: 'Sem alcance adicional, seu Golpe Reativo só cobre 1 casa — os goblins podem atirar de longe sem nunca precisar entrar nesse alcance.',
      },
    ],
    conceptIds: ['posicionamento', 'alcance', 'map', 'escolha-de-arma'],
    classId: 'guerreiro',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 70,
  },
  {
    id: 'capstone-guerreiro',
    type: 'capstone',
    title: 'Fechando o combate: reação, MAP e posição juntos',
    command: '> scenario run guerreiro/capstone-01',
    setup:
      'Rodada 3 de um combate fechado contra um ogro brutamontes e um batedor goblin. Você guardou seu Golpe Reativo o combate inteiro e já gastou dois Golpes nesta rodada.',
    goal: 'Escolher a melhor 3ª ação, combinando o que você já sabe sobre MAP, reação e controle de posição.',
    state: [
      'O ogro está adjacente a você, com 8 PV restantes, e já anunciou que vai fugir no fim do turno dele.',
      'O batedor goblin está a 4 quadrados, recarregando a funda atrás de uma barricada baixa (cobertura).',
      'Você já fez dois Golpes nesta rodada (o segundo já com -5); sua arma marcial não é ágil.',
      'Sua reação de Golpe Reativo está disponível; falta 1 ação nesta rodada.',
      'Um aliado druida está a 2 quadrados, pronto para lançar uma magia de controle na próxima rodada se o ogro ficar perto.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Usar a 3ª ação para manter posição perto do ogro, guardando a reação para quando ele tentar fugir.',
        isBest: true,
        feedback:
          'Correto. A fuga do ogro é um movimento que vai deixar casas dentro do seu alcance, disparando o Golpe Reativo com dano cheio — sem MAP, porque a reação não sofre a penalidade. É o dano mais confiável disponível agora.',
      },
      {
        id: 'b',
        label: 'Terceiro Golpe no ogro agora (-10).',
        isBest: false,
        feedback: 'Mesmo com 8 PV no ogro, a chance de acerto com -10 é baixa. Vale mais deixar o dano garantido e sem penalidade da reação resolver isso quando ele fugir.',
      },
      {
        id: 'c',
        label: 'Mover-se para engajar o batedor goblin atrás da barricada.',
        isBest: false,
        feedback: 'Abandona o controle sobre o ogro — ele foge sem sofrer o Golpe Reativo porque você não estará mais no alcance, e a cobertura do goblin ainda reduz sua chance de acerto.',
      },
      {
        id: 'd',
        label: 'Demoralizar o ogro para reduzir sua CD de resistência antes que ele fuja.',
        isBest: false,
        feedback: 'Tem efeito real, mas menor do que garantir o Golpe Reativo com dano cheio — e ficar Apavorado não impede a fuga do ogro.',
      },
    ],
    conceptIds: ['reactive-strike', 'map', 'posicionamento', 'sequenciamento-de-recursos'],
    classId: 'guerreiro',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 130,
  },
  // ---- Feiticeiro (Sorcerer) ----
  {
    id: 'lab-feiticeiro-01',
    type: 'aplicacao',
    title: 'Escolha de Alvo: Qual Salvaguarda Atacar',
    command: '> scenario run feiticeiro/repertoire-01',
    setup:
      'Feiticeiro de linhagem Dracônica (exemplar arcano), nível 3, enfrenta um ogro batedor isolado. Recall Knowledge revelou as salvaguardas dele.',
    goal: 'Escolher a magia de slot que maximiza a chance de efeito, considerando as salvaguardas do ogro.',
    state: [
      'HP do ogro: cheio.',
      'Slots de 2º círculo disponíveis: 3.',
      'Fear (1º círculo, ataca Vontade) é conhecida e é signature spell.',
      'Electric Arc (cantrip, ataca Reflexos) sempre disponível.',
      'Salvaguardas do ogro: Fortitude alta, Reflexos mediano, Vontade baixa.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Lançar Fear em slot de 2º círculo (heightened via signature spell) mirando Vontade.',
        isBest: true,
        feedback:
          'Correto — Vontade é a salvaguarda mais fraca do ogro, e como Fear é signature spell você pode lançá-la heightened no slot que tiver disponível, sem precisar ter aprendido a versão de 2º círculo separadamente.',
      },
      {
        id: 'b',
        label: 'Lançar uma magia de dano genérica em slot de 2º círculo mirando Reflexos, "só para garantir dano".',
        isBest: false,
        feedback: 'Funciona, mas ignora a informação que você já tem: Reflexos é mediano, não a fraqueza real do alvo. Gasta um slot valioso por menos retorno esperado.',
      },
      {
        id: 'c',
        label: 'Ficar só no cantrip Electric Arc para não gastar slot.',
        isBest: false,
        feedback: 'Conserva recursos, mas contra Reflexos mediano o retorno é baixo e você desperdiça a vantagem de já saber a fraqueza (Vontade) do inimigo em um combate que vale o investimento.',
      },
      {
        id: 'd',
        label: 'Lançar uma magia de Fortitude para testar a defesa mais alta do ogro.',
        isBest: false,
        feedback: 'Pior escolha possível — Fortitude é a salvaguarda mais forte do ogro, o oposto do que Recall Knowledge indicou.',
      },
    ],
    conceptIds: ['repertoire', 'defense-matching', 'signature-spell'],
    classId: 'feiticeiro',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 60,
  },
  {
    id: 'lab-feiticeiro-02',
    type: 'aplicacao',
    title: 'Signature Spell: Heighten Agora ou Guardar o Slot?',
    command: '> scenario run feiticeiro/signature-02',
    setup:
      'Mesmo Feiticeiro nível 3, agora enfrentando dois inimigos com Vontade fraca em sequência, sem descanso completo entre eles.',
    goal: 'Decidir como usar Fear (signature spell) e os slots restantes pensando nos dois combates, não só no atual.',
    state: [
      'Slots restantes: 2 de 2º círculo, 1 de 1º círculo.',
      'Fear é signature spell — pode ser lançada em qualquer círculo de slot disponível, sem aprender versão heightened separada.',
      'Dois inimigos com Vontade fraca pela frente, provavelmente sem descanso completo entre eles.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Lançar Fear no slot de 1º círculo no primeiro inimigo, guardando os slots de 2º círculo para o segundo combate ou emergências.',
        isBest: true,
        feedback: 'Correto — como signature spell, Fear funciona em qualquer círculo de slot disponível. Gastar o slot mais barato agora preserva os slots de 2º círculo, mais valiosos, para o que vier depois.',
      },
      {
        id: 'b',
        label: 'Lançar Fear heightened no slot de 2º círculo no primeiro inimigo "para garantir".',
        isBest: false,
        feedback: 'Desperdiça um slot mais valioso quando o de 1º círculo já resolveria — sem descanso completo pela frente, esse excesso de poder no primeiro alvo custa caro no segundo combate.',
      },
      {
        id: 'c',
        label: 'Trocar Fear por um cantrip equivalente para não gastar nenhum slot.',
        isBest: false,
        feedback: 'Cantrips não escalam com o mesmo impacto que uma magia de slot bem mirada contra Vontade fraca — abrir mão do slot mais barato aqui é conservadorismo excessivo.',
      },
      {
        id: 'd',
        label: 'Gastar os dois slots de 2º círculo em Fear no primeiro inimigo para garantir o efeito.',
        isBest: false,
        feedback: 'Ainda pior — gastar dois slots em um único lançamento contra um alvo já favorável deixa você sem nada para o segundo combate.',
      },
    ],
    conceptIds: ['signature-spell', 'repertoire', 'resource-management'],
    classId: 'feiticeiro',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 70,
  },
  {
    id: 'lab-feiticeiro-03',
    type: 'comparacao',
    title: 'Slots Quase Acabando: Cantrip ou Último Slot?',
    command: '> scenario run feiticeiro/cantrip-vs-slot-03',
    setup: 'Combate longo, quarto encontro do dia sem descanso completo. Restam poucos recursos.',
    goal: 'Decidir entre gastar o último slot ou confiar no cantrip para fechar o combate.',
    state: [
      'Slots restantes: 1 de 1º círculo.',
      'Inimigo com poucos HP restantes, na faixa de dano de um cantrip bem lançado.',
      'Electric Arc (cantrip) e Fear (slot) ambos disponíveis.',
      'Sorcerous Potency já soma bônus de status ao dano do cantrip.',
    ],
    choices: [
      {
        id: 'a',
        label: 'Lançar Electric Arc (cantrip) — o bônus de Sorcerous Potency deve bastar para finalizar o inimigo com poucos HP.',
        isBest: true,
        feedback: 'Correto — com o inimigo já baixo, o cantrip potencializado por Sorcerous Potency resolve o combate sem gastar o único slot restante, que fica disponível para o resto do dia.',
      },
      {
        id: 'b',
        label: 'Gastar o último slot em Fear para garantir o efeito.',
        isBest: false,
        feedback: 'Overkill: gastar o recurso mais escasso do dia (o último slot) num inimigo que um cantrip já resolveria é desperdício — e você fica sem nenhum slot para o resto da sessão.',
      },
      {
        id: 'c',
        label: 'Não fazer nada ofensivo e usar a ação para Recall Knowledge.',
        isBest: false,
        feedback: 'Você já sabe o suficiente para agir — gastar a ação em informação quando o inimigo está perto de cair só atrasa o combate.',
      },
      {
        id: 'd',
        label: 'Recuar e deixar os aliados terminarem, guardando magia por precaução.',
        isBest: false,
        feedback: 'Conservadorismo desnecessário — o cantrip sem custo de slot já é a opção de baixo risco; recuar cede a ação sem motivo.',
      },
    ],
    conceptIds: ['cantrip-vs-slot', 'sorcerous-potency', 'resource-management'],
    classId: 'feiticeiro',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 55,
  },
  {
    id: 'capstone-feiticeiro',
    type: 'capstone',
    title: 'Emboscada na Caverna do Dragão Jovem',
    command: '> scenario run feiticeiro/capstone-01',
    setup:
      'Feiticeiro de linhagem Dracônica nível 5 lidera a resposta contra um bando de cultistas guardando a entrada de uma caverna, com um dragão jovem adormecido mais adiante. Combate de 3 rodadas antes que reforços cheguem.',
    goal: 'Gerenciar repertório, Magia de Sangue e escolha de salvaguarda ao longo de 3 rodadas para neutralizar os cultistas antes dos reforços, preservando recursos para o dragão.',
    state: [
      'Rodada 1: 3 cultistas agrupados, Vontade fraca, Reflexos mediano.',
      'Slots disponíveis: 2 de 3º círculo, 2 de 2º círculo, cantrips ilimitados.',
      'Fear é signature spell (heighten livre); Flurry of Claws (magia de linhagem, Ponto de Foco) disponível.',
      'Magia de Sangue (Dracônica): ao lançar um dom da linhagem ou a magia de linhagem, +1 de status em CA por 1 rodada em você ou em um aliado.',
      'Reforços chegam ao fim da rodada 3 — o dragão jovem ainda dorme se o barulho for contido.',
    ],
    choices: [
      {
        id: 'a',
        label:
          'Rodada 1: Fear em slot baixo mirando Vontade dos cultistas; Rodada 2: Flurry of Claws (Ponto de Foco, dispara Magia de Sangue) para dano + CA; Rodada 3: cantrip para finalizar, guardando os slots de 3º círculo para o dragão.',
        isBest: true,
        feedback: 'Sequência ideal — ataca a fraqueza real (Vontade) primeiro e barato, converte o recurso de foco (grátis, não é slot) em dano e defesa via Magia de Sangue, e termina com cantrip para preservar os slots mais fortes para a ameaça real: o dragão.',
      },
      {
        id: 'b',
        label: 'Rodada 1: gastar os dois slots de 3º círculo em dano bruto nos cultistas para acabar rápido.',
        isBest: false,
        feedback: 'Resolve os cultistas rápido, mas queima justamente os slots que fariam diferença contra o dragão jovem depois — recurso errado para o alvo errado.',
      },
      {
        id: 'c',
        label: 'Rodada 1 a 3: só cantrips, guardando todos os slots e o Ponto de Foco para o dragão.',
        isBest: false,
        feedback: 'Conservador demais — contra 3 cultistas com Vontade fraca, ignorar Fear e Flurry of Claws (que nem gasta slot) deixa o grupo em risco maior por mais rodadas do que o necessário, sem ganho real de recursos guardados.',
      },
      {
        id: 'd',
        label: 'Rodada 1: Flurry of Claws direto nos cultistas; Rodada 2: repetir Flurry of Claws; Rodada 3: repetir de novo.',
        isBest: false,
        feedback: 'Ignora que Flurry of Claws depende de Ponto de Foco (recurso muito limitado, normalmente 1 por dia sem Refocus) — repetir sem Refocus não é possível na maioria dos casos, e a variedade de salvaguardas dos cultistas não é explorada.',
      },
    ],
    conceptIds: ['repertoire', 'blood-magic', 'defense-matching', 'signature-spell', 'resource-management'],
    classId: 'feiticeiro',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 130,
  },
  // ---- Cenários de aplicação vinculados às 9 lições novas ----
  {
    id: 'aplicacao-proficiencia',
    type: 'aplicacao',
    title: 'Calculando o modificador certo',
    command: '> scenario run licao/proficiencia-01',
    setup: 'Seu personagem de nível 6 tem Sabedoria +2 e é master em Percepção.',
    goal: 'Calcular o modificador total de Percepção antes de rolar iniciativa.',
    state: ['Nível: 6', 'Sabedoria: +2', 'Rank em Percepção: master'],
    choices: [
      { id: 'a', label: '+8 (ignorando o bônus do rank)', isBest: false, feedback: 'Isso esquece de somar o bônus de proficiência do rank master (nível + 6).' },
      { id: 'b', label: '+14 (nível + 6 + Sabedoria)', isBest: true, feedback: 'Correto: master soma nível + 6 (6 + 6 = 12) à Sabedoria (+2), totalizando +14.' },
      { id: 'c', label: '+10 (nível + 4, como se fosse expert)', isBest: false, feedback: 'Isso usa o bônus de expert (+4) em vez do bônus de master (+6).' },
      { id: 'd', label: '+16 (nível + 8, como se fosse legendary)', isBest: false, feedback: 'Isso usa o bônus de legendary (+8) em vez do de master (+6).' },
    ],
    conceptIds: ['proficiencia'],
    lessonId: 'proficiencia',
    source: 'Player Core — Proficiency (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
  {
    id: 'aplicacao-bonus-penalidades',
    type: 'aplicacao',
    title: 'Somando bônus de tipos diferentes',
    command: '> scenario run licao/bonus-penalidades-01',
    setup: 'Você está flanqueando um inimigo (+2 de circunstância por um talento de equipe), recebeu +1 de status de uma magia de heroísmo, e sofre -1 de item por uma arma danificada.',
    goal: 'Determinar o modificador total correto para o ataque.',
    state: ['Bônus de circunstância (flanqueamento por talento): +2', 'Bônus de status (heroísmo): +1', 'Penalidade de item (arma danificada): -1'],
    choices: [
      { id: 'a', label: 'Somar apenas os bônus e ignorar a penalidade: +3', isBest: false, feedback: 'A penalidade de item também se aplica; ignorá-la infla o resultado.' },
      { id: 'b', label: 'Somar tudo, pois são tipos diferentes: +2', isBest: true, feedback: 'Correto: circunstância, status e item são tipos diferentes, então todos se somam: +2 +1 -1 = +2.' },
      { id: 'c', label: 'Usar apenas o maior bônus (+2) e ignorar os demais', isBest: false, feedback: 'A regra de não acúmulo só vale entre bônus do MESMO tipo; aqui os tipos são diferentes.' },
      { id: 'd', label: 'Cancelar o bônus e a penalidade de mesmo valor: +0', isBest: false, feedback: 'Bônus e penalidade de tipos diferentes não se cancelam automaticamente; some cada um separadamente.' },
    ],
    conceptIds: ['bonus-penalidades'],
    lessonId: 'bonus-penalidades',
    source: 'Player Core — Bonuses and Penalties (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
  {
    id: 'aplicacao-map-avancada',
    type: 'aplicacao',
    title: 'MAP com arma ágil',
    command: '> scenario run licao/map-avancada-01',
    setup: 'Você luta com uma rapieira (traço agile) e planeja três ataques no mesmo turno.',
    goal: 'Prever a sequência correta de penalidades dos três ataques.',
    state: ['Arma: rapieira (agile)', 'Ataque 1: sem penalidade', 'Ataque 2: ?', 'Ataque 3: ?'],
    choices: [
      { id: 'a', label: '0 / -5 / -10 (ignorando o traço ágil)', isBest: false, feedback: 'Esses são os valores padrão sem arma ágil; a rapieira reduz a penalidade.' },
      { id: 'b', label: '0 / -4 / -8 (aplicando o traço ágil)', isBest: true, feedback: 'Correto: armas ágeis reduzem a MAP para -4 no segundo ataque e -8 no terceiro.' },
      { id: 'c', label: '0 / -4 / -10 (reduz só o segundo ataque)', isBest: false, feedback: 'O traço ágil reduz tanto o segundo quanto o terceiro ataque em diante.' },
      { id: 'd', label: '0 / -5 / -8 (reduz só o terceiro ataque)', isBest: false, feedback: 'O traço ágil já reduz a penalidade a partir do segundo ataque.' },
    ],
    conceptIds: ['map-avancada'],
    lessonId: 'map-avancada',
    source: 'Player Core — Multiple Attack Penalty e Agile (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
  {
    id: 'aplicacao-movimento-espaco',
    type: 'aplicacao',
    title: 'Recuar sem provocar reação',
    command: '> scenario run licao/movimento-espaco-01',
    setup: 'Você está adjacente a um inimigo perigoso com Golpe Reativo disponível e precisa recuar 1,5 m sem provocá-lo.',
    goal: 'Escolher a ação de movimento certa para essa situação.',
    state: ['Distância necessária: 1,5 m', 'Inimigo tem Golpe Reativo disponível', 'Seu Deslocamento: 7,5 m'],
    choices: [
      { id: 'a', label: 'Usar Passo Largo (Stride)', isBest: false, feedback: 'Passo Largo provoca reações de movimento, então o inimigo poderia usar Golpe Reativo contra você.' },
      { id: 'b', label: 'Usar Passo (Step)', isBest: true, feedback: 'Correto: Passo move exatamente 1,5 m e não provoca reações baseadas em movimento.' },
      { id: 'c', label: 'Usar Saltar (Leap)', isBest: false, feedback: 'Saltar é para saltos e não evita reações de movimento nessa distância.' },
      { id: 'd', label: 'Não se mover', isBest: false, feedback: 'Ficar parado não resolve o problema de estar adjacente a um inimigo perigoso.' },
    ],
    conceptIds: ['movimento-espaco'],
    lessonId: 'movimento-espaco',
    source: 'Player Core — Movement, Step e Leap (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
  {
    id: 'aplicacao-ca-salvamentos',
    type: 'aplicacao',
    title: 'Qual defesa a armadilha testa',
    command: '> scenario run licao/ca-salvamentos-01',
    setup: 'Uma armadilha libera uma explosão de fogo em área que atinge todos os personagens próximos.',
    goal: 'Identificar qual defesa é testada por esse efeito.',
    state: ['Efeito: explosão de fogo em área', 'CA do grupo: variável', 'Reflexos do grupo: variável'],
    choices: [
      { id: 'a', label: 'CA, porque causa dano', isBest: false, feedback: 'CA é testada quando outra criatura ataca; efeitos em área normalmente pedem um salvamento.' },
      { id: 'b', label: 'Reflexos, porque é um perigo súbito em área', isBest: true, feedback: 'Correto: explosões e armadilhas em área tipicamente pedem um salvamento de Reflexos.' },
      { id: 'c', label: 'Fortitude, porque fogo afeta o corpo', isBest: false, feedback: 'Fortitude resiste a efeitos que debilitam o corpo, como veneno, não a perigos súbitos em área.' },
      { id: 'd', label: 'Vontade, porque é assustador', isBest: false, feedback: 'Vontade resiste a efeitos mentais, não a dano físico em área.' },
    ],
    conceptIds: ['ca-salvamentos'],
    lessonId: 'ca-salvamentos',
    source: 'Player Core — Saving Throws e Defenses (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 30,
  },
  {
    id: 'aplicacao-dying-recuperacao',
    type: 'aplicacao',
    title: 'Recaída com Ferido acumulado',
    command: '> scenario run licao/dying-recuperacao-01',
    setup: 'Seu personagem está com Ferido 1 e cai a 0 PV de novo após levar um golpe não crítico.',
    goal: 'Determinar o valor inicial correto de Morrendo (Dying).',
    state: ['Ferido atual: 1', 'Novo golpe: não crítico, reduz a 0 PV'],
    choices: [
      { id: 'a', label: 'Morrendo 1, porque o golpe não foi crítico', isBest: false, feedback: 'Isso ignora que o valor de Ferido se soma ao valor inicial de Morrendo.' },
      { id: 'b', label: 'Morrendo 2, porque o valor de Ferido se soma ao Morrendo inicial', isBest: true, feedback: 'Correto: cair a 0 PV normalmente concede Morrendo 1, mas esse valor é aumentado pelo Ferido atual (1), resultando em Morrendo 2.' },
      { id: 'c', label: 'Morrendo 4, ele morre imediatamente', isBest: false, feedback: 'Morrendo 4 é letal, mas o valor inicial aqui é bem menor que isso.' },
      { id: 'd', label: 'Nenhuma condição nova, pois já estava Ferido', isBest: false, feedback: 'Cair a 0 PV sempre concede Morrendo, independentemente de já estar Ferido.' },
    ],
    conceptIds: ['dying-recuperacao'],
    lessonId: 'dying-recuperacao',
    source: 'Player Core — Dying, Wounded e Recovery Checks (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 40,
  },
  {
    id: 'aplicacao-pericias-acoes',
    type: 'aplicacao',
    title: 'Escolhendo a ação certa em combate',
    command: '> scenario run licao/pericias-acoes-01',
    setup: 'Um aliado ferido está de pé no combate ativo; você é treinado em Medicina e carrega um kit de cura, mas o combate ainda não terminou.',
    goal: 'Escolher a ação mais eficiente no momento certo.',
    state: ['Aliado: com a condição Ferido, fora de perigo imediato de Morrendo', 'Você: treinado em Medicina, kit de cura em mãos', 'Combate: ainda ativo'],
    choices: [
      { id: 'a', label: 'Tratar Ferimentos agora, mesmo em combate', isBest: false, feedback: 'Tratar Ferimentos leva 10 minutos; normalmente não é viável durante o combate ativo.' },
      { id: 'b', label: 'Demoralizar o inimigo mais próximo e deixar Tratar Ferimentos para depois do combate', isBest: true, feedback: 'Correto: como Tratar Ferimentos exige 10 minutos, é mais eficiente usar uma ação de combate como Demoralizar agora.' },
      { id: 'c', label: 'Usar Recordar Conhecimento sobre o inimigo em vez de agir', isBest: false, feedback: 'Pode ajudar, mas não substitui uma ação de combate quando a informação já é conhecida.' },
      { id: 'd', label: 'Ajudar um aliado a se levantar sem necessidade', isBest: false, feedback: 'Ninguém está Caído nesta situação; essa ação não se aplica aqui.' },
    ],
    conceptIds: ['pericias-acoes'],
    lessonId: 'pericias-acoes',
    source: 'Player Core — Skill Actions (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 40,
  },
  {
    id: 'aplicacao-condicoes-visao-geral',
    type: 'aplicacao',
    title: 'Efeitos combinados de Caído',
    command: '> scenario run licao/condicoes-visao-geral-01',
    setup: 'Um inimigo é derrubado (fica Caído) por um talento de combate.',
    goal: 'Prever quais efeitos combinados esse inimigo agora sofre.',
    state: ['Inimigo: acabou de ficar Caído', 'Sem flanqueamento no momento'],
    choices: [
      { id: 'a', label: 'Apenas a penalidade em ataques', isBest: false, feedback: 'Caído também concede Desprevenido, não só a penalidade de ataque.' },
      { id: 'b', label: 'Desprevenido (-2 CA) e penalidade de circunstância em ataques, pela própria condição Caído', isBest: true, feedback: 'Correto: a condição Caído concede Desprevenido automaticamente, além da penalidade de ataque.' },
      { id: 'c', label: 'Nenhum efeito até que alguém o flanqueie', isBest: false, feedback: 'Caído já concede Desprevenido por si só, sem depender de flanqueamento.' },
      { id: 'd', label: 'Apavorado, porque cair no chão abala o moral', isBest: false, feedback: 'Caído não concede Apavorado; isso viria de uma fonte diferente, como Demoralizar.' },
    ],
    conceptIds: ['condicoes-visao-geral'],
    lessonId: 'condicoes-visao-geral',
    source: 'Player Core — Conditions, Prone e Off-Guard (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
  {
    id: 'aplicacao-magia-fundamentos',
    type: 'aplicacao',
    title: 'Custos de cantrip e magia de foco',
    command: '> scenario run licao/magia-fundamentos-01',
    setup: 'Um feiticeiro de nível 5 quer conjurar um cantrip de dano e depois uma magia de foco no mesmo turno.',
    goal: 'Entender o custo de recurso de cada conjuração.',
    state: ['Nível do feiticeiro: 5', 'Cantrip: sem custo de slot, aprimorado automaticamente', 'Magias de foco disponíveis: 1'],
    choices: [
      { id: 'a', label: 'Ambas gastam slots de magia comuns', isBest: false, feedback: 'Nem cantrips nem magias de foco usam os slots de magia comuns.' },
      { id: 'b', label: 'O cantrip não gasta nada e a magia de foco gasta 1 Ponto de Foco da reserva própria', isBest: true, feedback: 'Correto: cantrips são à vontade e sem custo de slot; magias de foco consomem 1 Ponto de Foco de uma reserva separada.' },
      { id: 'c', label: 'O cantrip gasta 1 Ponto de Foco e a magia de foco é grátis', isBest: false, feedback: 'Isso inverte os custos: é a magia de foco que usa Pontos de Foco, não o cantrip.' },
      { id: 'd', label: 'Ambas são grátis e ilimitadas', isBest: false, feedback: 'A magia de foco tem um custo real: 1 Ponto de Foco de uma reserva limitada.' },
    ],
    conceptIds: ['magia-fundamentos'],
    lessonId: 'magia-fundamentos',
    source: 'Player Core — Cantrips e Focus Spells (Remaster)',
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    xp: 35,
  },
];

export const getScenario = (id: string) => scenarios.find((s) => s.id === id);

export const scenariosForClass = (classId: string) => scenarios.filter((s) => s.classId === classId);

export const scenariosForLesson = (lessonId: string) => scenarios.filter((s) => s.lessonId === lessonId);

// Ações pesquisáveis — referência rápida (cap. 8.1 do plano mestre).

import type { EditorialMeta } from './editorial';

export type ActionCost = 1 | 2 | 3 | 'reaction' | 'free';

export type ActionCategoria = 'Movimento' | 'Combate' | 'Percepção' | 'Social' | 'Atletismo' | 'Conhecimento e Cura';

export type GameAction = EditorialMeta & {
  id: string;
  nome: string;
  nomeEn: string;
  custo: ActionCost;
  categoria: ActionCategoria;
  gatilho?: string;
  resumo: string;
  erroComum?: string;
};

const AON_SOURCE = 'Player Core (Remaster) — Archives of Nethys';
const REVIEWED = '2026-07-12';

export const actions: GameAction[] = [
  // ---- Movimento ----
  {
    id: 'stride',
    nome: 'Passo Largo',
    nomeEn: 'Stride',
    custo: 1,
    categoria: 'Movimento',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Você se move até o seu Deslocamento por um caminho razoavelmente direto, desviando de perigos óbvios ao longo do trajeto.',
    erroComum: 'Não é uma ação livre: gastar Passo Largo consome uma das suas três ações do turno.',
  },
  {
    id: 'step',
    nome: 'Passo',
    nomeEn: 'Step',
    custo: 1,
    categoria: 'Movimento',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Move-se com cautela apenas 1,5 metro, sem provocar reações que dependem de deixar um quadrado ameaçado, como o Golpe Reativo.',
    erroComum: 'Só pode ser usado se seu Deslocamento for de pelo menos 3 metros (10 pés); com Deslocamento reduzido a ação fica indisponível.',
  },
  {
    id: 'leap',
    nome: 'Saltar',
    nomeEn: 'Leap',
    custo: 1,
    categoria: 'Movimento',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Salta até 3 metros na horizontal (4,5 m se seu Deslocamento for 9 m ou mais), ou até 1,5 m na vertical somado a 1,5 m na horizontal.',
    erroComum: 'Para saltar mais longe que isso é preciso Correr e Saltar (Long Jump), uma atividade separada com teste de Atletismo.',
  },
  {
    id: 'stand',
    nome: 'Levantar',
    nomeEn: 'Stand',
    custo: 1,
    categoria: 'Movimento',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo: 'Você se levanta da condição Caído, encerrando a penalidade de ataque e o -2 de CA que ela impunha.',
  },
  // ---- Combate ----
  {
    id: 'strike',
    nome: 'Golpe',
    nomeEn: 'Strike',
    custo: 1,
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Ataca uma criatura ao alcance com uma arma ou desarmado, comparando d20 mais o bônus de ataque contra a CA do alvo.',
    erroComum: 'O 2º e o 3º Golpe no mesmo turno sofrem a MAP (penalidade de múltiplos ataques): -5/-10, ou -4/-8 com arma ágil.',
  },
  {
    id: 'raise-a-shield',
    nome: 'Erguer Escudo',
    nomeEn: 'Raise a Shield',
    custo: 1,
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Posiciona o escudo empunhado para receber o bônus de circunstância à CA listado nele, valendo até o início do seu próximo turno.',
    erroComum: 'Exige um escudo empunhado com a mão livre (broquéis são exceção); não funciona apenas por estar carregando um escudo nas costas.',
  },
  {
    id: 'take-cover',
    nome: 'Buscar Cobertura',
    nomeEn: 'Take Cover',
    custo: 1,
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Aperta-se contra um obstáculo para elevar cobertura padrão a cobertura maior (+4 de circunstância à CA) ou ganhar cobertura padrão (+2) quando ainda não tinha.',
    erroComum: 'Exige já ter cobertura padrão, estar perto de algo que permita se cobrir, ou estar Caído — não cria cobertura do nada.',
  },
  {
    id: 'escape',
    nome: 'Escapar',
    nomeEn: 'Escape',
    custo: 1,
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Tenta se livrar de Agarrado, Imobilizado ou Preso testando contra a DC do efeito responsável, usando o bônus de ataque desarmado, Acrobacia ou Atletismo.',
    erroComum: 'Uma falha crítica impede uma nova tentativa de Escapar até o início do seu próximo turno.',
  },
  {
    id: 'aid',
    nome: 'Ajudar',
    nomeEn: 'Aid',
    custo: 'reaction',
    categoria: 'Combate',
    gatilho: 'Um aliado está prestes a usar uma ação que exige teste de perícia ou de ataque que você combinou ajudar.',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Depois de combinar a ajuda com uma ação no turno anterior, você usa a reação para tentar um teste e conceder um bônus de circunstância ao teste do aliado.',
    erroComum: 'Sem preparar a ajuda com uma ação antes (explicando ao mestre como vai ajudar), a reação de Ajudar não pode ser usada.',
  },
  {
    id: 'ready',
    nome: 'Preparar',
    nomeEn: 'Ready',
    custo: 2,
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Prepara uma ação ou ação livre para executar como reação assim que um gatilho escolhido por você acontecer antes do início do seu próximo turno.',
    erroComum: 'Se o gatilho não ocorrer, a ação preparada se perde no fim do seu próximo turno — Preparar não acumula para depois.',
  },
  {
    id: 'delay',
    nome: 'Atrasar',
    nomeEn: 'Delay',
    custo: 'free',
    categoria: 'Combate',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Sai da ordem de iniciativa no início do seu turno sem agir, podendo retomar suas ações depois de qualquer outro participante antes do fim da rodada.',
    erroComum: 'Se a rodada terminar sem você ter retomado a iniciativa, as ações daquele turno são perdidas.',
  },
  // ---- Percepção ----
  {
    id: 'seek',
    nome: 'Procurar',
    nomeEn: 'Seek',
    custo: 1,
    categoria: 'Percepção',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Examina uma área em busca de criaturas ou objetos, testando Percepção contra a DC de Furtividade de cada alvo dentro do alcance observado.',
  },
  {
    id: 'hide',
    nome: 'Esconder-se',
    nomeEn: 'Hide',
    custo: 1,
    categoria: 'Percepção',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Usa cobertura, cobertura maior ou concentração para passar de observado a escondido perante uma criatura, com o mestre testando sua Furtividade em segredo.',
    erroComum: 'Só funciona contra quem você já tem cobertura ou concentração — sem isso não há como se Esconder.',
  },
  {
    id: 'sneak',
    nome: 'Esgueirar-se',
    nomeEn: 'Sneak',
    custo: 1,
    categoria: 'Percepção',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Move-se até metade do Deslocamento tentando permanecer indetectável ou escondido, com o mestre comparando sua Furtividade à Percepção de cada observador ao final do movimento.',
    erroComum: 'Falar ou fazer barulho alto durante o movimento rebaixa o resultado de indetectável para apenas escondido.',
  },
  // ---- Social ----
  {
    id: 'demoralize',
    nome: 'Demoralizar',
    nomeEn: 'Demoralize',
    custo: 1,
    categoria: 'Social',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Tenta abalar um inimigo a até 9 metros com um teste de Intimidação contra a Vontade dele, deixando-o Apavorado em caso de sucesso.',
    erroComum: 'Falar um idioma que o alvo não entende impõe -4 de circunstância, e o alvo fica imune a novas tentativas por 10 minutos.',
  },
  {
    id: 'feint',
    nome: 'Fintar',
    nomeEn: 'Feint',
    custo: 1,
    categoria: 'Social',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Usa um floreio enganoso — teste de Blefe contra a Percepção do alvo, ao alcance corpo-a-corpo — para deixá-lo desprevenido contra seu próximo Golpe.',
    erroComum: 'Uma falha crítica deixa você mesmo desprevenido contra o alvo até o fim do seu próximo turno.',
  },
  {
    id: 'create-a-diversion',
    nome: 'Criar Diversão',
    nomeEn: 'Create a Diversion',
    custo: 1,
    categoria: 'Social',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Usa um gesto, truque ou fala distraída para testar Blefe contra a Percepção de quem você quer despistar, ficando escondido de quem falhar em perceber.',
    erroComum: 'O efeito termina assim que você faz qualquer coisa além de usar Passo ou Furtividade — inclusive um Golpe, que ainda assim conta com o alvo desprevenido.',
  },
  // ---- Atletismo ----
  {
    id: 'trip',
    nome: 'Derrubar',
    nomeEn: 'Trip',
    custo: 1,
    categoria: 'Atletismo',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Testa Atletismo contra o Reflexos do alvo para jogá-lo ao chão, deixando-o com a condição Caído em caso de sucesso.',
    erroComum: 'Exige uma mão livre e que o alvo não seja mais de um tamanho maior que você; criaturas sem pernas costumam ser imunes.',
  },
  // ---- Conhecimento e Cura ----
  {
    id: 'recall-knowledge',
    nome: 'Recordar Conhecimento',
    nomeEn: 'Recall Knowledge',
    custo: 1,
    categoria: 'Conhecimento e Cura',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Testa a perícia de conhecimento apropriada ao tema e faz uma pergunta ao mestre, que responde de acordo com o grau de sucesso obtido.',
    erroComum: 'Uma falha crítica entrega uma informação incorreta, apresentada pelo mestre como se fosse verdadeira.',
  },
  {
    id: 'treat-wounds',
    nome: 'Tratar Feridas',
    nomeEn: 'Treat Wounds',
    custo: 1,
    categoria: 'Conhecimento e Cura',
    source: AON_SOURCE,
    ruleset: 'remaster',
    reviewedAt: REVIEWED,
    resumo:
      'Com um kit de curandeiro, dedica 10 minutos tratando uma criatura ferida e testa Medicina contra DC 15 (ajustável) para restaurar pontos de vida e remover Ferido.',
    erroComum: 'Não é uma ação de combate: exige 10 minutos inteiros, e o alvo tratado fica imune a novas tentativas por 1 hora.',
  },
];

export const categoriasAcao: (ActionCategoria | 'Todas')[] = [
  'Todas',
  'Movimento',
  'Combate',
  'Percepção',
  'Social',
  'Atletismo',
  'Conhecimento e Cura',
];

export const getAction = (id: string) => actions.find((a) => a.id === id);

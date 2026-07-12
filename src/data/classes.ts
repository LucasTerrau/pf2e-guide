// Licenças de classe — estrutura fixa do documento mestre (cap. 11):
// visão, motor, preparação, primeiro turno, recuperação de erro.
// Conteúdo em PT-BR, PF2e Remaster. Não copia texto do Archives of Nethys.
//
// Campos opcionais (papel, decisoesNivel1, cicloDeTurno, recuperacaoRecursos,
// errosComuns, labIds, capstoneId) só estão preenchidos para as classes que já
// receberam a licença completa (padrão de qualidade do pacote C1: Guerreiro e
// Feiticeiro). As demais têm apenas turnCard — o resto é backlog.

import type { EditorialMeta } from './editorial';

export type TurnCard = {
  planoA: string;
  planoB: string;
  terceiraAcao: string;
  reacao?: string;
  recursoLimitado?: string;
};

export type ClassInfo = EditorialMeta & {
  id: string;
  nome: string;
  nomeEn: string;
  resumo: string;
  tags: string[];
  raridade: 'Comum' | 'Incomum' | 'Rara';
  atributo: string;
  hp: number;
  complexidade: 'Baixa' | 'Média' | 'Alta' | 'Muito alta';
  descricao: string;
  motor: { titulo: string; texto: string };
  ritmo: string;
  dicaMestre: string;
  papel?: { combate: string; exploracao: string; social: string };
  decisoesNivel1?: string[];
  cicloDeTurno?: string;
  recuperacaoRecursos?: string;
  errosComuns?: string[];
  labIds?: string[];
  capstoneId?: string;
  turnCard?: TurnCard;
};

export const classes: ClassInfo[] = [
  {
    id: 'guerreiro',
    nome: 'Guerreiro',
    nomeEn: 'Fighter',
    source: 'Player Core (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Combatente habilidoso com maestria em armas.',
    tags: ['Combate', 'Habilidoso'],
    raridade: 'Comum',
    atributo: 'Força ou Destreza',
    hp: 10,
    complexidade: 'Baixa',
    descricao:
      'O Guerreiro se dedica ao domínio das armas. É a classe com a maior proficiência de ataque do jogo, ganhando um Feat de Guerreiro exclusivo. Sua força não está em um recurso escondido, e sim em acertar mais e reagir melhor que os outros.',
    motor: {
      titulo: 'Golpe Reativo (Reactive Strike)',
      texto:
        'Quando uma criatura no seu alcance usa uma ação de movimento ou manipulação, realiza um ataque à distância ou deixa um quadrado durante movimento, o gatilho pode permitir seu Golpe Reativo. Leia o texto da habilidade para conferir exceções.',
    },
    ritmo:
      'Ataque, mas lembre do MAP (penalidade de múltiplos ataques): o 2º e o 3º Strike no mesmo turno perdem eficiência. Muitas vezes a melhor 3ª ação é mover, Demoralizar ou Derrubar, não um terceiro ataque ruim.',
    dicaMestre:
      'Posicione seus inimigos para forçar o jogador a escolher entre alcance e cobertura. É o melhor jeito de tornar o combate tático.',
    papel: {
      combate:
        'É o melhor "acertador" do jogo desde o nível 1: proficiência de arma em Especialista (Expert) em armas simples e marciais, algo que nenhuma outra classe tem tão cedo. Na prática, isso significa acertos mais consistentes contra alvos de CA alta e um Golpe Reativo que raramente erra. O Guerreiro não precisa de um recurso especial para ser bom em combate — a própria ficha já entrega isso.',
      exploracao:
        'Fora do combate, o Guerreiro contribui pouco de forma passiva: não tem magia, não destrava fechaduras e não substitui um batedor. Seu valor na exploração vem das perícias treinadas escolhidas no nível 1 (Acrobatics ou Athletics, mais as baseadas em Inteligência) e da resiliência física — é quem abre portas travadas na força, escala, nada ou carrega peso quando o grupo precisa.',
      social:
        'Não é uma classe desenhada para interações sociais: sem bônus especiais a Diplomacia ou Enganação. O papel social típico do Guerreiro é a presença física — Intimidação/Demoralizar como parte do kit de combate, ou simplesmente ser a ameaça visível que muda o tom de uma negociação.',
    },
    decisoesNivel1: [
      'Atributo-chave (Força ou Destreza): Força favorece armas pesadas de perto e dano bruto; Destreza favorece armas finesse/à distância e uma CA melhor sem depender de armadura pesada. Essa escolha define que tipo de "atacador" você vai ser pelo resto da campanha.',
      'Proficiência em armas: diferente de quase toda outra classe, o Guerreiro já começa Especialista (Expert) em armas simples e marciais (e Treinado em avançadas). Não é uma escolha entre grupos de arma — é uma vantagem de acerto ampla que faz qualquer arma marcial escolhida já valer a pena desde o primeiro combate.',
      'Perícia inicial (Acrobatics ou Athletics): Athletics abre Agarrar, Derrubar e Empurrar como opções de controle físico; Acrobatics ajuda a escapar de agarrões e atravessar terreno difícil. É a escolha que define se o Guerreiro também assume um papel de controle no grupo.',
      'Feat de Guerreiro de nível 1: aqui mora a identidade tática do personagem. Double Slice (duas armas) empurra para dano consistente; Point-Blank Shot favorece um Guerreiro à distância; Reactive Shield troca parte da defesa por uma reação diferente do Golpe Reativo; Snagging Strike acrescenta controle (Desprevenido) ao acerto. Vale notar que Reactive Shield compete pela mesma reação usada pelo Golpe Reativo — só dá para usar uma por rodada.',
      'Armadura e escudo: o Guerreiro começa Treinado em toda armadura, então a escolha real é armadura pesada (mais CA, menos mobilidade) versus leve/sem armadura (mais Destreza aproveitada, mais mobilidade) — combinada com a escolha de atributo-chave acima.',
    ],
    cicloDeTurno:
      'Abertura: posicione-se dentro do alcance de quem você quer ameaçar — o Golpe Reativo só existe se você já estiver perto quando o gatilho acontecer, então mover primeiro costuma valer mais do que atacar de longe. Ação principal: Golpe no alvo mais vulnerável ou mais perigoso ao seu alcance. Terceira ação: pare e pergunte se um segundo Golpe (agora sob MAP) ainda tem valor esperado — muitas vezes vale mais Demoralizar, Derrubar, Ajudar um aliado ou se reposicionar para cobrir mais inimigos com a reação do que insistir num ataque com -10. Reação: guardada o combate inteiro para o Golpe Reativo, disparado quando um inimigo ao seu alcance se move, manipula algo, ataca à distância ou deixa uma casa adjacente — lembre que a ação Passo é desenhada para não provocar essa reação. Plano B: sem alvo bom nem gatilho à vista, use a ação livre para controlar posição (gargalos, flancos), preparando o próximo turno em vez de forçar um ataque ruim.',
    recuperacaoRecursos:
      'O Guerreiro não tem um recurso que "recarrega" como a Fúria do Bárbaro ou slots de magia — não há nada para gerenciar entre descansos. O que substitui isso são dois limites simples e constantes: a proficiência de arma (que já é alta e não se esgota, só perde valor turno a turno por causa do MAP) e a única reação por rodada, que precisa ser lida e guardada para o gatilho certo do Golpe Reativo (ou trocada por um feat reativo concorrente, como Reactive Shield). Jogar bem o Guerreiro é administrar posicionamento e essa reação, não um medidor de recurso.',
    errosComuns: [
      'Golpear uma terceira vez por hábito, mesmo com -10 de MAP contra uma CA alta — na maioria das vezes essa ação vale mais como Demoralizar, reposicionamento ou controle.',
      'Gastar Reactive Shield e depois não ter reação sobrando para o Golpe Reativo — as duas competem pelo mesmo espaço em uma rodada normal.',
      'Ficar fora do alcance de ameaça no início do turno do inimigo e perder o Golpe Reativo por não ter se posicionado antes.',
      'Achar que a ação Passo do inimigo dispara Golpe Reativo — ela é especificamente desenhada para não provocar reações, mesmo saindo de uma casa adjacente.',
      'Escolher Força ou Destreza sem pensar na combinação com armadura e arma do feat de nível 1, criando uma ficha com CA baixa e sem o dano compensando.',
    ],
    turnCard: {
      planoA: 'Golpe no alvo mais vulnerável dentro do alcance, mantendo posição para futuros gatilhos de Golpe Reativo.',
      planoB: 'Sem alvo bom disponível: mover para ameaçar mais inimigos, Demoralizar ou Derrubar como abertura.',
      terceiraAcao: 'Segundo Golpe só se o bônus após o MAP ainda tiver acerto razoável; senão, controle, reposicionamento ou Ajudar um aliado.',
      reacao: 'Golpe Reativo guardado para quando um inimigo ao alcance se mover, manipular algo, atacar à distância ou deixar uma casa adjacente (exceto via Passo).',
      recursoLimitado: 'Sem recurso diário — o limite real é 1 reação por rodada e o custo crescente do MAP a cada ataque adicional.',
    },
    labIds: ['lab-guerreiro-01', 'lab-guerreiro-02', 'lab-guerreiro-03'],
    capstoneId: 'capstone-guerreiro',
  },
  {
    id: 'mago',
    nome: 'Mago',
    nomeEn: 'Wizard',
    source: 'Player Core (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Usuário de magia arcana poderosa.',
    tags: ['Magia', 'Inteligência'],
    raridade: 'Comum',
    atributo: 'Inteligência',
    hp: 6,
    complexidade: 'Alta',
    descricao:
      'O Mago prepara magias arcanas todo dia a partir de um grimório. Tem a maior flexibilidade de lista do jogo, ao custo de planejamento: você escolhe suas respostas antes da aventura começar.',
    motor: {
      titulo: 'Preparação Arcana',
      texto:
        'A cada descanso você prepara slots de magia. Reserve cantrips confiáveis para o turno-a-turno e slots para emergências. Escolher a magia também é escolher qual defesa do alvo você vai testar (CA, Fortitude, Reflexos ou Vontade).',
    },
    ritmo:
      'Guarde slots altos para quando importarem. Cantrips resolvem a maioria dos turnos. Antes de conjurar, pergunte: essa magia mira o save mais fraco do inimigo?',
    dicaMestre:
      'Dê ao Mago pistas sobre resistências e imunidades dos inimigos. Recompensar o Recall Knowledge deixa o planejamento da classe brilhar.',
    turnCard: {
      planoA: 'Abra com um cantrip confiável e reserve o slot certo para a magia que mira a defesa mais fraca do alvo (CA, Fortitude, Reflexos ou Vontade).',
      planoB: 'Sem certeza da resistência do inimigo, fique no cantrip e use Recall Knowledge antes de arriscar um slot alto.',
      terceiraAcao: 'Reposicionar-se para manter distância segura ou fazer Recall Knowledge, em vez de forçar um segundo cantrip fraco.',
      recursoLimitado: 'Slots de magia preparados por dia — os de rank alto são para emergências, não para o turno-a-turno.',
    },
  },
  {
    id: 'ladino',
    nome: 'Ladino',
    nomeEn: 'Rogue',
    source: 'Player Core (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Mestre da furtividade e precisão.',
    tags: ['Furtivo', 'Destreza'],
    raridade: 'Comum',
    atributo: 'Destreza (ou o atributo do arquétipo)',
    hp: 8,
    complexidade: 'Média',
    descricao:
      'O Ladino é a classe com mais perícias treinadas e o mestre do Ataque Furtivo. Seu poder vem de posicionamento: criar a condição certa antes de acertar.',
    motor: {
      titulo: 'Ataque Furtivo',
      texto:
        'Quando o alvo está desprevenido (off-guard), você adiciona dados extras de dano. Flanquear, usar Fintar ou deixar o alvo desprevenido de outra forma é a preparação central do seu turno.',
    },
    ritmo:
      'Garanta a condição de desprevenido primeiro, ataque depois. Sua 3ª ação costuma ser mover para flanco, Fintar ou usar uma perícia útil.',
    dicaMestre:
      'Deixe o mapa com posições que premiam o flanqueamento. Inimigos que se agrupam demais entregam ataques furtivos de graça.',
    turnCard: {
      planoA: 'Garanta que o alvo fique desprevenido (flanquear ou Fintar) e então aplique o Golpe com Ataque Furtivo.',
      planoB: 'Sem flanco disponível, use Fintar como abertura para criar o desprevenido antes de atacar.',
      terceiraAcao: 'Mover para uma posição de flanco ou usar uma perícia útil, em vez de um terceiro ataque sem o bônus de furtivo.',
    },
  },
  {
    id: 'clerigo',
    nome: 'Clérigo',
    nomeEn: 'Cleric',
    source: 'Player Core (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Canal do poder divino e cura.',
    tags: ['Divino', 'Suporte'],
    raridade: 'Comum',
    atributo: 'Sabedoria',
    hp: 8,
    complexidade: 'Média',
    descricao:
      'O Clérigo canaliza a fonte divina de sua divindade. Prepara magias divinas e tem acesso a uma fonte robusta de cura ou dano por meio da font (Healing ou Harming).',
    motor: {
      titulo: 'Font Divina',
      texto:
        'Você recebe slots extras dedicados a Curar ou Ferir. Curar muda conforme as ações: com 1 ação é toque; com 2 ações ganha alcance e mais cura em um alvo; com 3 ações cria uma emanação que afeta criaturas válidas na área. Escolha a versão conforme a situação.',
    },
    ritmo:
      'Segure a cura para o momento certo; cure em área quando compensar. Fora da cura, você ainda tem ações ofensivas e de suporte úteis.',
    dicaMestre:
      'Não puna o grupo por depender do Clérigo: crie ameaças que exigem escolha entre curar e agir, não que obriguem a curar todo turno.',
    turnCard: {
      planoA: 'Avalie o aliado mais ameaçado e use Curar com 2 ações para cura à distância em um único alvo.',
      planoB: 'Com vários aliados feridos, gaste 3 ações em Curar para criar uma emanação que cura todos na área.',
      terceiraAcao: 'Use uma ação ofensiva ou de suporte fora da cura, guardando a font para o momento em que ela realmente decidir o combate.',
      recursoLimitado: 'Slots da Font Divina dedicados a Curar ou Ferir — limitados por dia, então cure só quando compensar.',
    },
  },
  {
    id: 'barbaro',
    nome: 'Bárbaro',
    nomeEn: 'Barbarian',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Combatente feroz movido pela fúria.',
    tags: ['Combate', 'Fúria'],
    raridade: 'Comum',
    atributo: 'Força',
    hp: 12,
    complexidade: 'Baixa',
    descricao:
      'O Bárbaro entra em Fúria (Rage) para converter dor em dano bruto. Tem o maior HP por nível e um dos maiores danos por golpe do jogo, com uma economia de turno simples e direta.',
    motor: {
      titulo: 'Fúria (Rage)',
      texto:
        'Entrar em Fúria custa uma ação e concede dano bônus e vigor, ao custo de uma pequena penalidade à CA. É um recurso que você liga no início do combate e mantém.',
    },
    ritmo:
      'Entre em Fúria cedo e feche a distância. Sua penalidade à CA significa que às vezes a 3ª ação é se posicionar, não atacar de novo.',
    dicaMestre:
      'Dê alvos que compensem o avanço agressivo. Inimigos com muita reação punem quem só corre para o meio sem pensar.',
    turnCard: {
      planoA: 'Entre em Fúria na primeira ação e feche distância para golpear com o dano bônus.',
      planoB: 'Já furioso e com o alvo fora de alcance, use o turno para avançar em vez de arriscar um ataque à distância ruim.',
      terceiraAcao: 'Reposicione-se para o próximo alvo, já que a penalidade de CA da Fúria torna um terceiro ataque impreciso arriscado demais.',
      recursoLimitado: 'A Fúria liga uma penalidade de CA enquanto durar — decida a cada rodada se vale manter ativa perto do fim do combate.',
    },
  },
  {
    id: 'campeao',
    nome: 'Campeão',
    nomeEn: 'Champion',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Protetor jurado que defende aliados.',
    tags: ['Divino', 'Defesa'],
    raridade: 'Comum',
    atributo: 'Força ou Destreza',
    hp: 10,
    complexidade: 'Média',
    descricao:
      'O Campeão faz um juramento a uma causa e o defende com uma reação central que protege aliados. É a classe defensora por excelência: sua posição no mapa importa antes mesmo do gatilho acontecer.',
    motor: {
      titulo: 'Reação de Campeão',
      texto:
        'Quando um aliado por perto é atingido, sua reação reduz o dano e/ou pune o agressor. Para funcionar, você precisa estar posicionado perto de quem quer proteger antes do golpe.',
    },
    ritmo:
      'Fique entre o inimigo e os aliados frágeis. Guarde sua reação e leia quem está mais ameaçado antes de gastar suas ações.',
    dicaMestre:
      'Ameace os aliados frágeis, não só o Campeão. É isso que dá sentido à reação defensiva dele.',
    turnCard: {
      planoA: 'Posicione-se perto do aliado mais vulnerável antes do golpe, para poder acionar sua reação quando ele for atingido.',
      planoB: 'Se nenhum aliado próximo estiver em risco, avance para ficar perto de quem for o próximo alvo provável.',
      terceiraAcao: 'Reposicione-se para cobrir outro aliado em vez de atacar, mantendo a reação disponível para o gatilho certo.',
      reacao: 'Um aliado próximo é atingido por um ataque — a reação reduz o dano e/ou pune o agressor.',
    },
  },
  {
    id: 'feiticeiro',
    nome: 'Feiticeiro',
    nomeEn: 'Sorcerer',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Magia inata vinda de uma linhagem.',
    tags: ['Magia', 'Espontâneo'],
    raridade: 'Comum',
    atributo: 'Carisma',
    hp: 6,
    complexidade: 'Média',
    descricao:
      'O Feiticeiro conjura de forma espontânea: conhece um repertório e escolhe na hora qual slot gastar. A linhagem (bloodline) define tradição e magias temáticas extras.',
    motor: {
      titulo: 'Repertório Espontâneo',
      texto:
        'Você não prepara magias específicas: escolhe no momento qual slot usar entre as que conhece. Signature spells podem ser lançadas em ranks maiores sem ocupar espaço no repertório.',
    },
    ritmo:
      'Flexibilidade é sua força — mas o repertório é pequeno, então escolha-o com cuidado. Cantrips seguram a linha; slots resolvem o momento decisivo.',
    dicaMestre:
      'Varie as defesas dos inimigos entre encontros para o Feiticeiro sentir valor em ter opções para vários saves.',
    papel: {
      combate:
        'Dano à distância flexível: a cada ataque você escolhe entre cantrip (grátis, ilimitado) ou slot (recurso raro, mais forte) e mira a pior salvaguarda do alvo. Sorcerous Potency já dá bônus de status a dano/cura em toda magia de slot desde o nível 1 — e também nos cantrips, que sobem de círculo automaticamente.',
      exploracao:
        'Fora de combate, as poucas magias utilitárias do repertório (ex.: Detectar Magia, compreender idiomas) resolvem obstáculos sem gastar recursos de combate — vale reservar ao menos uma vaga do repertório para isso.',
      social:
        'Carisma alto vira teste social direto. A perícia de linhagem (ex.: Intimidação na Dracônica) somada a Diplomacia/Enganação torna o Feiticeiro um rosto de grupo plausível mesmo sem treinar tudo.',
    },
    decisoesNivel1: [
      'Escolher a linhagem (bloodline) — ela fixa a tradição de magia (arcana, divina, ocultista ou primal), a perícia de linhagem treinada, um cantrip e uma magia de 1º círculo extra no repertório, e a magia de linhagem (focus spell). Ex.: a linhagem Dracônica escolhe um "exemplar" de dragão que decide a tradição — exemplares arcanos dão Arcana como segunda perícia, além de Intimidação.',
      'Carisma como atributo-chave é fixo — define CD de magia e teste de ataque de magia, e não muda com a linhagem escolhida.',
      'Montar o repertório inicial: 4 cantrips + 2 magias de 1º círculo à escolha, mais 1 cantrip e 1 magia de 1º círculo grátis da linhagem — total 5 cantrips e 3 magias de 1º círculo conhecidas. Cada escolha é permanente até retraining.',
      'Treinar a perícia de linhagem (já vem grátis da escolha acima) e reforçar ao menos uma perícia de Carisma (Diplomacia, Enganação ou Intimidação).',
      'Sorcerous Potency já está ativa no nível 1: toda magia de dano ou cura lançada com slot (e cantrips, que sobem de círculo automaticamente) ganha bônus de status igual ao círculo da magia — não é uma escolha, mas molda o ritmo desde o primeiro turno. Signature Spells só chega no nível 3, então no nível 1 nenhuma magia ainda pode ser heightened livremente.',
    ],
    cicloDeTurno:
      'Turno padrão: decida cantrip (grátis, sempre disponível, já com bônus de Sorcerous Potency) ou slot (recurso finito, mais forte) mirando a pior salvaguarda conhecida do alvo. Se a magia lançada for um dom da linhagem ou a magia de linhagem (ex.: Fear ou Flurry of Claws na Dracônica), Magia de Sangue dispara automaticamente — na Dracônica, +1 de status em CA por 1 rodada em você ou em um aliado. A 3ª ação normalmente é mover para manter distância, Recall Knowledge para achar a salvaguarda fraca, ou uma ação social/utilitária. Não há reação de classe própria no nível 1. Plano B quando os slots acabam: cair para cantrips, que continuam recebendo o bônus de Sorcerous Potency.',
    recuperacaoRecursos:
      'Slots de magia voltam cheios após as preparações diárias (cerca de 10 minutos, normalmente após uma noite de descanso completo) — diferente do Mago, o Feiticeiro não escolhe magias nesse momento: o repertório é fixo, então a preparação diária só reabastece os slots, sem decisão nenhuma para fazer. Cantrips nunca gastam slot e estão sempre disponíveis. A magia de linhagem com Ponto de Foco (como Flurry of Claws) recupera separadamente via Refocus, uma atividade curta fora do ciclo de slots.',
    errosComuns: [
      'Tratar o repertório como se fosse a lista do Mago — tentar "cobrir tudo" com só 3 magias de 1º círculo é impossível; escolha poucas magias que cobrem salvaguardas diferentes e aceite os buracos.',
      'Gastar slots altos cedo demais em combates fáceis, ficando sem resposta para o encontro decisivo da sessão.',
      'Ignorar cantrips por parecerem "fracos" — com Sorcerous Potency eles seguem relevantes a sessão inteira e não competem pelo recurso finito.',
      'Esquecer de mirar a salvaguarda fraca do alvo — lançar a magia favorita em vez da que ataca Reflexos/Vontade/Fortitude conforme o inimigo.',
      'Ignorar a perícia de linhagem e os testes de Carisma fora de combate, jogando o Feiticeiro só como "canhão de dano".',
    ],
    turnCard: {
      planoA: 'Magia de slot que mira a pior salvaguarda conhecida do alvo (Recall Knowledge antes, se possível) — maior retorno por turno.',
      planoB: 'Cantrip equivalente (mesma linha de dano/efeito, sem gastar slot) quando os slots acabam ou o encontro é fácil.',
      terceiraAcao: 'Mover para manter distância/linha de visão, Recall Knowledge para identificar a salvaguarda fraca, ou uma ação social/utilitária.',
      reacao: 'Nenhuma reação de classe no nível 1 — não reserve ação para isso.',
      recursoLimitado: 'Repertório pequeno (3 magias de 1º círculo + 5 cantrips no nível 1) e poucos slots por dia — cada magia conhecida é permanente até retraining.',
    },
    labIds: ['lab-feiticeiro-01', 'lab-feiticeiro-02', 'lab-feiticeiro-03'],
    capstoneId: 'capstone-feiticeiro',
  },
  {
    id: 'monge',
    nome: 'Monge',
    nomeEn: 'Monk',
    source: 'Player Core 2 (Remaster) — Archives of Nethys',
    ruleset: 'remaster',
    reviewedAt: '2026-07-12',
    resumo: 'Artista marcial de postura e mobilidade.',
    tags: ['Combate', 'Postura'],
    raridade: 'Comum',
    atributo: 'Força ou Destreza',
    hp: 10,
    complexidade: 'Média',
    descricao:
      'O Monge combina golpes desarmados rápidos, alta mobilidade e posturas (stances) que redefinem seus ataques. É tático: a postura escolhida molda o que seu turno pode fazer.',
    motor: {
      titulo: 'Posturas (Stances)',
      texto:
        'Entrar em uma postura custa uma ação e muda seus golpes desarmados e opções. Você mantém a postura pelo combate — escolher a certa para a situação é o coração da classe.',
    },
    ritmo:
      'Entre na postura, feche distância e use sua mobilidade para flanquear ou fugir de reações. Flurry premia acertar, então busque o alvo desprevenido.',
    dicaMestre:
      'Terrenos verticais e inimigos móveis fazem a mobilidade do Monge brilhar mais do que um corredor reto.',
    turnCard: {
      planoA: 'Entre na postura certa para a situação e feche distância para atacar buscando o alvo desprevenido.',
      planoB: 'Sem alvo desprevenido, use a mobilidade da classe para flanquear antes de golpear.',
      terceiraAcao: 'Use a mobilidade para escapar de reações ou se reposicionar, em vez de um terceiro golpe de Flurry impreciso.',
    },
  },
];

export const getClass = (id: string) => classes.find((c) => c.id === id);

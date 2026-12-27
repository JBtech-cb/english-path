import type { WorkMission } from "./types";

export const standup: WorkMission = {
  slug: "stand-up",
  number: 4,
  part: 2,
  title: "Stand-up in three lines",
  subtitle:
    "Dizer o que fez, o que vai fazer e o que está travando — em três frases curtas",
  goal:
    "Participar de um daily stand-up: contar o que você fez ontem, o que vai fazer hoje e se há algum bloqueio, e entender o status dos colegas.",
  minutes: 12,
  skills: ["escuta", "fala", "vocabulario", "gramatica"],
  place: "stand-up",
  canDo: "dar meu status no stand-up e dizer se estou travado em algo.",
  newWords: [
    { term: "daily stand-up", translation: "reunião diária rápida do time" },
    { term: "Yesterday I worked on…", translation: "Ontem eu trabalhei em…" },
    { term: "Today I'm going to…", translation: "Hoje eu vou…" },
    { term: "I'm working on…", translation: "Estou trabalhando em…" },
    { term: "I'm still waiting for…", translation: "Ainda estou esperando por…" },
    { term: "blocker", translation: "bloqueio, impedimento" },
    {
      term: "I don't have any blockers.",
      translation: "Não tenho nenhum bloqueio.",
    },
    { term: "I need help with…", translation: "Preciso de ajuda com…" },
    { term: "I'm almost done.", translation: "Estou quase terminando." },
    { term: "I'll finish it today.", translation: "Vou terminar isso hoje." },
    {
      term: "Could you help me with…?",
      translation: "Você poderia me ajudar com…?",
    },
    {
      term: "Let's talk about it after the stand-up.",
      translation: "Vamos falar disso depois do stand-up.",
    },
  ],
  notebook: [
    {
      heading: "Três frases, sempre na mesma ordem",
      body: [
        "O stand-up é uma reunião curta: cada pessoa responde três perguntas na mesma ordem. O que você fez ontem, o que vai fazer hoje e se há algum bloqueio.",
        "Para ontem, use o passado simples: I finished the report. I talked to the client. I worked on the login page.",
        "Para hoje, use I'm going to + verbo ou o presente contínuo: Today I'm going to test it. Today I'm working on the same task. No fim, diga I don't have any blockers. ou explique o bloqueio.",
      ],
      table: {
        columns: ["quando", "forma", "exemplo"],
        rows: [
          ["ontem", "passado simples", "Yesterday I finished the report."],
          ["hoje", "I'm going to + verbo", "Today I'm going to test it."],
          [
            "bloqueio",
            "I don't have any blockers. / I need help with…",
            "I don't have any blockers.",
          ],
        ],
      },
      examples: [
        {
          en: "Yesterday I worked on the new page. Today I'm going to test it.",
          pt: "Ontem eu trabalhei na página nova. Hoje eu vou testá-la.",
        },
        {
          en: "I'm still waiting for the photos. It's a blocker for the launch.",
          pt: "Ainda estou esperando as fotos. É um bloqueio para o lançamento.",
        },
      ],
    },
    {
      heading: "Ontem e hoje sem decorar",
      body: [
        "O passado simples dos verbos regulares termina em -ed: worked, finished, talked, tested. Alguns são irregulares: I went, I saw, I had, I made.",
        "Hoje pode ser I'm going to + verbo (um plano) ou I'm + verbo em -ing (o que está em andamento): Today I'm going to call the supplier. I'm working on the budget.",
        "Quando você já falou de uma tarefa, use it em vez de repetir o nome: I finished the first version. Today I'm going to test it.",
      ],
      examples: [
        {
          en: "I finished the first version. Today I'm going to test it.",
          pt: "Terminei a primeira versão. Hoje vou testá-la.",
        },
        {
          en: "Yesterday I talked to the client. Today I'm working on the report.",
          pt: "Ontem falei com o cliente. Hoje estou trabalhando no relatório.",
        },
      ],
    },
    {
      heading: "Bloqueios e pedidos de ajuda",
      body: [
        "Bloqueio em inglês é blocker. Se está tudo bem, diga I don't have any blockers. — any aparece antes de blockers.",
        "Se algo está travando, diga o que é: I'm still waiting for the test results. I need help with the API. I don't have access to the system.",
        "Para pedir ajuda sem sair do assunto, use Could you help me with…? ou Can we talk about it after the stand-up?. O time resolve o resto fora da reunião.",
      ],
      examples: [
        {
          en: "I'm still waiting for the test results. Could you help me with that?",
          pt: "Ainda estou esperando o resultado dos testes. Você poderia me ajudar com isso?",
        },
        {
          en: "I don't have any blockers. Today I'm going to finish the page.",
          pt: "Não tenho nenhum bloqueio. Hoje vou terminar a página.",
        },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "wk-stand-a1",
      prompt: "Yesterday I ___ on the new page.",
      options: ["worked", "work", "working"],
      answer: 0,
      explanation:
        "Yesterday I worked on the new page. Ontem pede passado simples: worked. Work seria presente, e working precisaria de was ou am.",
    },
    {
      kind: "meeting",
      id: "wk-stand-a2",
      title: "Daily stand-up · terça-feira",
      prompt: "Ouça o começo do stand-up e responda.",
      lines: [
        {
          speaker: "Lia",
          text: "Good morning, everyone. Let's start the stand-up. Bruno, can you go first?",
        },
        {
          speaker: "Bruno",
          text: "Sure. Yesterday I worked on the login page. Today I'm going to test it. I don't have any blockers.",
        },
        {
          speaker: "Lia",
          text: "Thanks, Bruno. Ana, what about you?",
        },
      ],
      question: "O que Bruno vai fazer hoje?",
      options: [
        "Testar a página de login.",
        "Falar com o cliente.",
        "Terminar o relatório.",
      ],
      answer: 0,
      explanation:
        "Bruno diz: “Today I'm going to test it.” O it é a login page que ele mencionou na frase anterior.",
    },
    {
      kind: "build",
      id: "wk-stand-a3",
      prompt: "Monte: “Hoje eu vou testar o login.”",
      bank: ["Today", "I'm", "going", "to", "test", "the", "login", "will"],
      answer: ["Today", "I'm", "going", "to", "test", "the", "login"],
      hint: "depois de going vem to + verbo",
      explanation:
        "Today I'm going to test the login. Para o plano de hoje, a forma é I'm going to + verbo; will não entra aqui.",
    },
    {
      kind: "type",
      id: "wk-stand-a4",
      prompt: "Complete: “Yesterday I ___ the report.” (terminei)",
      answer: ["finished"],
      explanation:
        "Yesterday I finished the report. Finish vira finished no passado: o verbo termina em -ed.",
    },
    {
      kind: "choice",
      id: "wk-stand-a5",
      prompt: "I'm still waiting ___ the test results.",
      options: ["for", "to", "at"],
      answer: 0,
      explanation:
        "I'm still waiting for the test results. Wait for é a expressão fixa para “esperar por algo”.",
    },
    {
      kind: "speak",
      id: "wk-stand-a6",
      prompt: "Diga o seu status de hoje no microfone.",
      audio: "Today I'm going to test the login page.",
      hint: "I'm going to sai junto",
      explanation:
        "Today I'm going to test the login page. Se o microfone perdeu o going to, repita só “going to” e depois a frase inteira — é ele que marca o plano de hoje.",
    },
    {
      kind: "context",
      id: "wk-stand-a7",
      prompt: "Responda: você não tem nenhum bloqueio.",
      context: "Do you have any blockers?",
      answer: [
        "i don't have any blockers",
        "i do not have any blockers",
        "no i don't have any blockers",
        "no i do not have any blockers",
        "i don't have any blocker",
        "i have no blockers",
      ],
      explanation:
        "I don't have any blockers. Em inglês natural, a negativa pede any: not … any blockers.",
    },
    {
      kind: "meeting",
      id: "wk-stand-a8",
      title: "Daily stand-up · quarta-feira",
      prompt: "Ouça o status da Ana e responda.",
      lines: [
        {
          speaker: "Lia",
          text: "Ana, how is the new website going?",
        },
        {
          speaker: "Ana",
          text: "It's almost done. I'm still waiting for the photos from the client.",
        },
        {
          speaker: "Lia",
          text: "Do you need help with that?",
        },
        {
          speaker: "Ana",
          text: "Yes, could you send them a message? They answer fast when you write.",
        },
      ],
      question: "Qual é o bloqueio da Ana?",
      options: [
        "Ela está esperando as fotos do cliente.",
        "Ela precisa terminar a página de login.",
        "Ela não tem acesso ao site.",
      ],
      answer: 0,
      explanation:
        "Ana diz: “I'm still waiting for the photos from the client.” As fotos são o que está travando o site.",
    },
    {
      kind: "speak",
      id: "wk-stand-a9",
      prompt: "Peça ajuda no microfone: você precisa de ajuda com o orçamento.",
      audio: "I need help with the budget.",
      hint: "need help with sai junto",
      explanation:
        "I need help with the budget. Se o microfone perdeu o with, repita só “help with” e depois a frase inteira. O with liga help ao que você precisa.",
    },
    {
      kind: "dictation",
      id: "wk-stand-a10",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I'll finish it today.",
      answer: ["i'll finish it today", "i will finish it today"],
      hint: "I'll é a contração de I will",
      explanation:
        "I'll finish it today. I'll = I will, para uma promessa ou um plano de hoje; finish é terminar.",
    },
    {
      kind: "transform",
      id: "wk-stand-a11",
      prompt: "Transforme a frase para a negativa.",
      source: "I finished the report.",
      target: "negative",
      answer: ["i didn't finish the report", "i did not finish the report"],
      hint: "no passado, a negativa usa didn't + verbo normal",
      explanation:
        "I didn't finish the report. Com didn't, o verbo volta à forma normal: finish, sem -ed.",
    },
    {
      kind: "order",
      id: "wk-stand-a12",
      prompt:
        "Coloque o diálogo em ordem: o seu stand-up com a Lia.",
      bank: [
        "I'm still waiting for the photos. Could you send the client a message?",
        "Good morning, Ana. How is the new page going?",
        "Sure. Let's talk about it after the stand-up.",
        "Not bad. Yesterday I talked to the client and finished the first version.",
        "Today I'm going to test it. I don't have any blockers, but the photos are a problem.",
      ],
      answer: [
        "Good morning, Ana. How is the new page going?",
        "Not bad. Yesterday I talked to the client and finished the first version.",
        "Today I'm going to test it. I don't have any blockers, but the photos are a problem.",
        "I'm still waiting for the photos. Could you send the client a message?",
        "Sure. Let's talk about it after the stand-up.",
      ],
      hint: "a pergunta abre; ontem vem antes de hoje; o pedido de ajuda vem no fim",
      explanation:
        "O stand-up segue a ordem: pergunta, o que você fez ontem, o que vai fazer hoje, o bloqueio e o combinado para depois.",
    },
  ],
  task: {
    title: "Seu stand-up em 30 segundos",
    body:
      "Sem ler, fale em voz alta ou para um colega: o que você fez ontem, o que vai fazer hoje e se há algum bloqueio. Use as três frases na ordem: Yesterday I…, Today I'm going to…, I don't have any blockers.",
  },
};

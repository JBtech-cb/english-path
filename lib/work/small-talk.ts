import type { WorkMission } from "./types";

export const smallTalk: WorkMission = {
  slug: "small-talk",
  number: 2,
  title: "Small talk that works",
  subtitle: "Puxar, manter e encerrar uma conversa curta com colegas",
  goal:
    "Começar uma conversa curta com um colega, perguntar como foi o fim de semana, reagir ao que a pessoa diz e encerrar de um jeito educado.",
  minutes: 11,
  skills: ["vocabulario", "escuta", "fala", "escrita"],
  place: "conversa curta",
  canDo: "puxar, manter e encerrar uma conversa curta com um colega.",
  newWords: [
    { term: "How's it going?", translation: "Como vai?" },
    { term: "Not bad, thanks.", translation: "Nada mal, obrigado." },
    { term: "How was your weekend?", translation: "Como foi o seu fim de semana?" },
    { term: "What about you?", translation: "E você?" },
    { term: "That sounds fun!", translation: "Isso parece divertido!" },
    { term: "I know what you mean.", translation: "Sei como é." },
    { term: "Anyway,", translation: "Enfim, de qualquer forma" },
    { term: "I should go.", translation: "Eu preciso ir." },
    { term: "It was nice talking to you.", translation: "Foi bom conversar com você." },
    { term: "See you later.", translation: "Até mais tarde." },
    { term: "catch up", translation: "colocar a conversa em dia" },
  ],
  notebook: [
    {
      heading: "Abrir sem assunto",
      body: [
        "How's it going? é o cumprimento mais comum entre colegas: quer dizer “como vai?”. A resposta pode ser Not bad, thanks. ou Pretty good, thanks.",
        "Para puxar assunto em uma segunda-feira, pergunte How was your weekend? (como foi o seu fim de semana?). Como o fim de semana já passou, o verbo é was.",
        "Sempre devolva a pergunta com And you? ou What about you?. Assim a conversa não morre depois da sua resposta.",
      ],
      examples: [
        { en: "Hi, Ana! How's it going? — Not bad, thanks. And you?", pt: "Oi, Ana! Como vai? — Nada mal, obrigado. E você?" },
        { en: "How was your weekend? — It was great, thanks.", pt: "Como foi seu fim de semana? — Foi ótimo, obrigado." },
      ],
    },
    {
      heading: "Manter: reaja ao que a pessoa disse",
      body: [
        "Uma conversa curta vive de reações curtas. Para algo bom, use That sounds fun!, That sounds great! ou Nice!.",
        "Para mostrar que entendeu uma situação difícil, use I know what you mean. (sei como é). Para pedir mais detalhes, use Really? Tell me more.",
        "Depois de reagir, conte algo seu: I went to the beach. I stayed home and watched a movie. I visited my family.",
      ],
      examples: [
        { en: "I went to the beach this weekend. — That sounds fun! Was it good?", pt: "Fui à praia neste fim de semana. — Parece divertido! Foi bom?" },
        { en: "I stayed home and watched a movie. — Nice! I know what you mean.", pt: "Fiquei em casa vendo um filme. — Legal! Sei como é." },
      ],
    },
    {
      heading: "Encerrar bem",
      body: [
        "Anyway serve para mudar de assunto ou fechar a conversa: Anyway, I should go. (enfim, eu preciso ir).",
        "I should go é uma desculpa educada. Depois vêm a despedida e um convite curto: It was nice talking to you. See you at lunch?",
        "Para fechar sem marcar nada, use See you later. ou Have a good one! (tenha um bom dia).",
      ],
      examples: [
        { en: "Anyway, I should go. See you at lunch?", pt: "Enfim, preciso ir. Até o almoço?" },
        { en: "It was nice talking to you. See you later!", pt: "Foi bom conversar com você. Até mais tarde!" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "wk-talk-a1",
      prompt: "“How's it going?” — “___, thanks. And you?”",
      options: ["Not bad", "Not good", "No bad"],
      answer: 0,
      explanation:
        "Not bad quer dizer “nada mal” e é uma resposta comum para How's it going?. And you? devolve a pergunta.",
    },
    {
      kind: "build",
      id: "wk-talk-a2",
      prompt: "Monte: “Como foi o seu fim de semana?”",
      bank: ["How", "was", "your", "weekend", "did"],
      answer: ["How", "was", "your", "weekend"],
      hint: "a pergunta começa com How was",
      explanation:
        "How was your weekend? Como o fim de semana é passado, o verbo é was; did não entra nessa pergunta.",
    },
    {
      kind: "type",
      id: "wk-talk-a3",
      prompt: "Complete: “That ___ fun!” (parece)",
      answer: ["sounds"],
      explanation:
        "That sounds fun! Sounds é o verbo que combina com adjetivo: sounds fun, sounds great, sounds good.",
    },
    {
      kind: "context",
      id: "wk-talk-a4",
      prompt: "Responda: seu fim de semana foi ótimo e devolva a pergunta.",
      context: "How was your weekend?",
      answer: [
        "it was great thanks and you",
        "it was great and you",
        "it was really great and you",
        "it was great thanks what about you",
        "it was great thanks how about you",
        "it was really great thanks and you",
      ],
      explanation:
        "It was great, thanks. And you? It was responde a How was…?, e And you? devolve a pergunta.",
    },
    {
      kind: "choice",
      id: "wk-talk-a5",
      prompt: "“I went to the beach this weekend.” — “___! Was it good?”",
      options: ["That sounds fun", "That hears fun", "That looks like fun"],
      answer: 0,
      explanation:
        "That sounds fun! Sounds é o verbo para “parece” quando você ouve algo bom. That hears fun não existe.",
    },
    {
      kind: "type",
      id: "wk-talk-a6",
      prompt: "Complete: “I know what you ___.” (sei como é)",
      answer: ["mean"],
      explanation:
        "I know what you mean. Mean é “querer dizer”; a frase pronta mostra que você entendeu a situação da pessoa.",
    },
    {
      kind: "build",
      id: "wk-talk-a7",
      prompt: "Monte: “Foi bom conversar com você.”",
      bank: ["It", "was", "nice", "talking", "to", "you", "with"],
      answer: ["It", "was", "nice", "talking", "to", "you"],
      hint: "talking to you",
      explanation:
        "It was nice talking to you. A forma fixa usa nice + verbo em -ing + to you.",
    },
    {
      kind: "dictation",
      id: "wk-talk-a8",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Anyway, I should go. See you later!",
      answer: ["anyway i should go see you later"],
      hint: "Anyway abre o encerramento",
      explanation:
        "Anyway, I should go. See you later! Anyway muda de assunto ou fecha a conversa; I should go é a desculpa educada para sair.",
    },
    {
      kind: "speak",
      id: "wk-talk-a9",
      prompt: "Fale a pergunta no microfone.",
      audio: "How was your weekend?",
      hint: "was your sai junto",
      explanation:
        "Se o microfone perdeu o weekend, repita só “weekend” e depois a pergunta inteira. O was precisa sair no meio.",
    },
    {
      kind: "transform",
      id: "wk-talk-a10",
      prompt: "Transforme a frase para a pergunta.",
      source: "It was a busy week.",
      target: "question",
      answer: ["was it a busy week"],
      hint: "was vai para a frente do sujeito",
      explanation:
        "Was it a busy week? No passado com was, a pergunta coloca was antes do sujeito.",
    },
    {
      kind: "order",
      id: "wk-talk-a11",
      prompt: "Coloque o diálogo em ordem: uma conversa de segunda-feira na copa.",
      bank: [
        "It was great, thanks. I went to the beach. And you?",
        "Sure! See you later.",
        "Not bad. How was your weekend?",
        "Hi, Ana! How's it going?",
        "That sounds fun! I stayed home and watched a movie.",
        "Nice! Anyway, I should go. See you at lunch?",
      ],
      answer: [
        "Hi, Ana! How's it going?",
        "Not bad. How was your weekend?",
        "It was great, thanks. I went to the beach. And you?",
        "That sounds fun! I stayed home and watched a movie.",
        "Nice! Anyway, I should go. See you at lunch?",
        "Sure! See you later.",
      ],
      hint: "a saudação abre; o encerramento vem depois da reação",
      explanation:
        "A conversa abre com How's it going?, segue com a pergunta sobre o fim de semana, as respostas com reação e termina com Anyway, I should go e a despedida.",
    },
    {
      kind: "choice",
      id: "wk-talk-a12",
      prompt: "“Anyway, I should go.” — “Sure! ___”",
      options: ["See you later.", "Nice to meet you.", "How's it going?"],
      answer: 0,
      explanation:
        "See you later. combina com um encerramento. Nice to meet you é para a primeira vez, e How's it going? abre a conversa.",
    },
  ],
  writing: {
    title: "Uma conversa curta com um colega",
    situation:
      "É segunda-feira e você encontrou um colega na copa. Escreva o diálogo da conversa de uns dois minutos: cumprimente, pergunte do fim de semana, conte algo que você fez, reaja e encerre.",
    prompt:
      "Escreva de 6 a 8 falas curtas, uma por linha. Use o banco de frases para abrir, manter e encerrar a conversa, e confira o checklist antes de concluir.",
    minWords: 35,
    maxWords: 100,
    checklist: [
      {
        id: "greet",
        label: "Cumprimente e pergunte como a pessoa está.",
        cue: "Use Hi! How's it going? ou How are you?",
        patterns: [
          "\\bhow(?:'s| is) it going\\b",
          "\\bhow are you\\b",
          "\\bhow are things\\b",
          "\\bhow(?:'s| is) everything\\b",
          "\\bhow have you been\\b",
        ],
      },
      {
        id: "weekend-question",
        label: "Pergunte como foi o fim de semana.",
        cue: "Use How was your weekend? ou Did you have a good weekend?",
        patterns: [
          "\\bhow was your (?:weekend|saturday|sunday|evening|night|day)\\b",
          "\\bdid you have a good (?:weekend|evening|night|day)\\b",
        ],
      },
      {
        id: "return-question",
        label: "Devolva a pergunta.",
        cue: "Use And you? ou What about you?",
        patterns: ["\\band you\\b", "\\bwhat about you\\b", "\\bhow about you\\b"],
      },
      {
        id: "share",
        label: "Conte algo que você fez no fim de semana.",
        cue: "Use I went to…, I stayed home and… ou I visited….",
        patterns: [
          "\\bi (?:went|stayed|visited|watched|played|cooked|worked|had|saw|studied|read|slept|met|walked|danced|listened)\\b",
          "\\bi didn't\\b",
        ],
      },
      {
        id: "react",
        label: "Reaja ao que a pessoa disse.",
        cue: "Use That sounds fun!, Nice! ou Really?.",
        patterns: [
          "\\bthat sounds\\b",
          "\\bsounds (?:fun|great|good|nice|amazing)\\b",
          "\\bnice\\b",
          "\\breally\\b",
          "\\bi know what you mean\\b",
          "\\bthat's (?:great|good|nice|cool|awesome)\\b",
          "\\bcool\\b",
          "\\bawesome\\b",
          "\\bamazing\\b",
        ],
      },
      {
        id: "close",
        label: "Encerre com uma despedida.",
        cue: "Use Anyway, I should go. See you later! ou It was nice talking to you.",
        patterns: [
          "\\bsee you\\b",
          "\\bcatch you later\\b",
          "\\bcatch up later\\b",
          "\\bit was nice talking\\b",
          "\\bhave a good\\b",
          "\\btalk soon\\b",
          "\\bi should go\\b",
          "\\bbye\\b",
          "\\bgoodbye\\b",
        ],
      },
    ],
    phraseBank: [
      {
        heading: "Abrir",
        phrases: [
          { en: "Hi, Ana! How's it going?", pt: "Oi, Ana! Como vai?" },
          { en: "Morning! How are you?", pt: "Bom dia! Como você está?" },
          { en: "Hey! How are things?", pt: "Oi! Como vão as coisas?" },
        ],
      },
      {
        heading: "Perguntar do fim de semana",
        phrases: [
          { en: "How was your weekend?", pt: "Como foi o seu fim de semana?" },
          { en: "Did you have a good weekend?", pt: "Você teve um bom fim de semana?" },
          { en: "What did you do?", pt: "O que você fez?" },
        ],
      },
      {
        heading: "Responder e devolver",
        phrases: [
          { en: "Not bad, thanks. And you?", pt: "Nada mal, obrigado. E você?" },
          { en: "It was great! I went to the beach. What about you?", pt: "Foi ótimo! Fui à praia. E você?" },
          { en: "Pretty good, thanks. How about you?", pt: "Muito bem, obrigado. E você?" },
        ],
      },
      {
        heading: "Contar o que você fez",
        phrases: [
          { en: "I stayed home and watched a movie.", pt: "Fiquei em casa e vi um filme." },
          { en: "I visited my family.", pt: "Visitei minha família." },
          { en: "I went to the beach.", pt: "Fui à praia." },
          { en: "I played football with friends.", pt: "Joguei futebol com amigos." },
        ],
      },
      {
        heading: "Reagir",
        phrases: [
          { en: "That sounds fun!", pt: "Isso parece divertido!" },
          { en: "Nice! Tell me more.", pt: "Legal! Conte mais." },
          { en: "Really? That's great.", pt: "Sério? Que ótimo." },
          { en: "I know what you mean.", pt: "Sei como é." },
        ],
      },
      {
        heading: "Encerrar",
        phrases: [
          { en: "Anyway, I should go. See you at lunch?", pt: "Enfim, preciso ir. Até o almoço?" },
          { en: "It was nice talking to you. See you later!", pt: "Foi bom conversar com você. Até mais tarde!" },
          { en: "Have a good one! Catch you later.", pt: "Tenha um bom dia! Até mais." },
        ],
      },
    ],
    model:
      "Hi, Ana! How's it going?\nNot bad, thanks. How was your weekend?\nIt was great! I went to the beach. And you?\nThat sounds fun! I stayed home and watched a movie.\nNice! Anyway, I should go. See you at lunch?\nSure! See you later.",
  },
  task: {
    title: "Sua conversa de dois minutos",
    body:
      "Escolha um colega e converse em voz alta: cumprimente com How's it going?, pergunte How was your weekend?, conte algo que você fez, reaja com That sounds fun! e encerre com Anyway, I should go. See you later!.",
  },
};

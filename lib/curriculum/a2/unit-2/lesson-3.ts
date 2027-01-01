import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "I can't, sorry",
  subtitle: "Recusar um convite com educação, dar o motivo e sugerir outro dia",
  goal:
    "Recusar um convite sem fechar a porta: agradecer, dizer que não pode com o motivo e sugerir outra data — e escrever a resposta completa.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "escrita"],
  newWords: [
    { term: "I can't", translation: "eu não posso", note: "I can't, sorry." },
    { term: "sorry", translation: "desculpe" },
    { term: "I have to", translation: "eu tenho que", note: "I have to work. / I have to study." },
    { term: "already", translation: "já", note: "I already have plans." },
    { term: "maybe", translation: "talvez" },
    { term: "next time", translation: "da próxima vez", note: "Maybe next time." },
    { term: "another day", translation: "outro dia" },
    { term: "instead", translation: "em vez disso, no lugar" },
    { term: "unfortunately", translation: "infelizmente" },
    { term: "busy", translation: "ocupado" },
    { term: "late", translation: "tarde, até tarde", note: "work late = trabalhar até tarde" },
    { term: "plans", translation: "planos, compromissos" },
  ],
  notebook: [
    {
      heading: "Recusar sem fechar a porta",
      body: [
        "Uma boa recusa tem três partes. Primeiro, mostre que gostou do convite: Thanks for the invitation! / I'd love to, but…",
        "Depois, diga que não pode e dê o motivo: I can't, sorry. I have to work late. / I'm going to my cousin's wedding. / I already have plans.",
        "Por fim, sugira outra opção: How about Sunday instead? / Maybe next weekend? / Can we meet next week? Assim o convite não morre.",
      ],
      table: {
        columns: ["etapa", "exemplo"],
        rows: [
          ["mostrar que gostou", "Thanks for the invitation!"],
          ["recusar", "I can't, sorry."],
          ["dar o motivo", "I have to work on Friday."],
          ["sugerir outra data", "How about Sunday instead?"],
        ],
      },
    },
    {
      heading: "I'd love to, but…",
      body: [
        "I'd love to, but I have to study. Soa educado porque a pessoa mostra vontade antes do “não”. O but separa o convite que agradou do motivo.",
        "I can't, sorry também é educado e direto. Depois de can't, o verbo fica na base: I can't go, I can't come, I can't stay.",
        "have to + verbo na base dá o motivo mais comum: I have to work, I have to study, I have to take my mother to the doctor.",
      ],
      examples: [
        { en: "I'd love to, but I have to work on Friday.", pt: "Eu adoraria, mas tenho que trabalhar na sexta." },
        { en: "I can't, sorry. I already have plans for Saturday.", pt: "Não posso, desculpe. Já tenho compromisso no sábado." },
        { en: "Unfortunately, I can't go. I have to study for a test.", pt: "Infelizmente, não posso ir. Tenho que estudar para uma prova." },
      ],
    },
    {
      heading: "Sugerir outro dia ou outra hora",
      body: [
        "How about + dia? e What about + dia? são as formas mais comuns: How about Sunday instead?",
        "Maybe next time e Let's do it another day servem quando não há uma data certa ainda.",
        "Para propor uma semana específica: Can we meet next week instead? O verbo depois de Can we fica na base (meet).",
      ],
      examples: [
        { en: "How about Sunday instead?", pt: "Que tal domingo, em vez disso?" },
        { en: "Maybe next weekend?", pt: "Talvez no próximo fim de semana?" },
        { en: "Let's do it another day.", pt: "Vamos deixar para outro dia." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u2l3-a1",
      prompt:
        "“Would you like to have dinner on Friday?” — “I'd love to, ___ I have to work.”",
      options: ["but", "and", "so"],
      answer: 0,
      explanation:
        "I'd love to, but… mostra que o convite agradou e introduz o motivo. And somaria e so daria consequência.",
    },
    {
      kind: "type",
      id: "a2u2l3-a2",
      prompt: "Complete: “I can't, ___. I'm very busy this week.” (desculpe)",
      answer: ["sorry"],
      explanation:
        "I can't, sorry. Sorry fecha a recusa com educação e o verbo depois de can't fica na base.",
    },
    {
      kind: "build",
      id: "a2u2l3-a3",
      prompt: "Monte: “Eu tenho que trabalhar na sexta.”",
      bank: ["I", "have", "to", "work", "on", "Friday", "must", "working"],
      answer: ["I", "have", "to", "work", "on", "Friday"],
      hint: "have to + verbo na base; on Friday = na sexta",
      explanation:
        "I have to work on Friday. Have to pede o verbo na base (work); must também existe, mas é mais forte e menos comum na conversa.",
    },
    {
      kind: "choice",
      id: "a2u2l3-a4",
      prompt: "“Can you come to the party?” — “___, next time.”",
      options: ["Maybe", "Instead", "Already"],
      answer: 0,
      explanation:
        "Maybe next time = talvez da próxima vez. Instead pede outra data (Sunday instead) e already é “já”.",
    },
    {
      kind: "type",
      id: "a2u2l3-a5",
      prompt: "Complete: “How ___ Sunday instead?” (Que tal)",
      answer: ["about"],
      explanation:
        "How about Sunday instead? How about sugere outra data; instead dá a ideia de “em vez disso”.",
    },
    {
      kind: "build",
      id: "a2u2l3-a6",
      prompt: "Monte: “Desculpe, eu não posso. Eu já tenho compromissos.”",
      bank: ["Sorry", "I", "can't", "I", "already", "have", "plans", "don't"],
      answer: ["Sorry", "I", "can't", "I", "already", "have", "plans"],
      hint: "can't + verbo na base; already = já",
      explanation:
        "Sorry, I can't. I already have plans. Depois de can't não entra “not” nem to: can't + verbo na base.",
    },
    {
      kind: "choice",
      id: "a2u2l3-a7",
      prompt: "“Thanks ___ the invitation, but I can't go.”",
      options: ["for", "to", "of"],
      answer: 0,
      explanation:
        "Thanks for the invitation! A preposição depois de thanks é for: thanks for + coisa.",
    },
    {
      kind: "type",
      id: "a2u2l3-a8",
      prompt: "Traduza para o inglês: “Talvez no próximo fim de semana.”",
      answer: ["maybe next weekend", "maybe next weekend?"],
      explanation:
        "Maybe next weekend. É a sugestão de outra data mais simples: maybe = talvez; next weekend = próximo fim de semana.",
    },
    {
      kind: "dictation",
      id: "a2u2l3-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I'd love to, but I'm busy on Saturday.",
      answer: [
        "i'd love to but i'm busy on saturday",
        "i would love to but i'm busy on saturday",
        "i'd love to but i am busy on saturday",
        "i would love to but i am busy on saturday",
      ],
      hint: "I'd love to abre; but marca o contraste; busy on Saturday fecha",
      explanation:
        "I'd love to, but I'm busy on Saturday. I'd love to mostra que gostou e but traz a recusa com o motivo.",
    },
    {
      kind: "speak",
      id: "a2u2l3-a10",
      prompt: "Fale a frase no microfone.",
      audio: "Sorry, I can't. Maybe next time.",
      hint: "can't termina com o som do t; next time sai junto",
      explanation:
        "Se o microfone perdeu o maybe next time, repita só “maybe next time” e depois a frase inteira. Can't precisa soar com o t no fim, sem parecer “can”.",
    },
    {
      kind: "order",
      id: "a2u2l3-a11",
      prompt:
        "Coloque o diálogo em ordem: você convida e a pessoa não pode na sexta.",
      bank: [
        "Sorry, I can't. I have to work late.",
        "How about Sunday instead?",
        "Are you free on Friday night?",
        "Sunday is perfect. Let's meet at seven!",
      ],
      answer: [
        "Are you free on Friday night?",
        "Sorry, I can't. I have to work late.",
        "How about Sunday instead?",
        "Sunday is perfect. Let's meet at seven!",
      ],
      hint: "a pergunta sobre sexta abre; a recusa vem antes da sugestão de domingo",
      explanation:
        "A conversa abre com Are you free on Friday night?, recebe Sorry, I can't com o motivo, sugere How about Sunday instead? e fecha com o dia aceito e a hora marcada.",
    },
    {
      kind: "invite",
      id: "a2u2l3-a12",
      prompt:
        "Recuse o convite com educação e sugira outro dia. A mensagem precisa ter todas as partes do checklist.",
      move: "decline",
      situation:
        "Uma colega convidou você para jantar na sexta-feira, mas você tem que trabalhar até tarde. Recuse com educação, dê o motivo e sugira o domingo.",
      minWords: 18,
      explanation:
        "A recusa educada tem quatro partes: thanks for… / I'd love to, but… (mostra que gostou), I can't… (recusa), o motivo (I have to work late) e a alternativa (How about Sunday instead? / Maybe next weekend?).",
      checklist: [
        {
          id: "thanks",
          label: "Agradece ou mostra que gostou do convite",
          cue: "Thanks for the invitation! / I'd love to, but…",
          patterns: [
            "thanks for",
            "thank you for",
            "i'd love to",
            "i would love to",
            "that's very kind",
            "that's nice",
            "how nice",
          ],
        },
        {
          id: "decline",
          label: "Recusa o convite",
          cue: "I can't, sorry. / Unfortunately, I can't go.",
          patterns: [
            "i can't",
            "i cannot",
            "i'm afraid",
            "i won't be able",
            "i'm busy",
            "i am busy",
            "i have to",
            "unfortunately",
            "but i'm",
            "but i am",
          ],
        },
        {
          id: "reason",
          label: "Dá o motivo",
          cue: "I have to work late. / I'm going to visit my family. / I already have plans.",
          patterns: [
            "have to",
            "going to",
            "my family",
            "already have",
            "i work",
            "working",
            "late",
            "my sister",
            "my mother",
            "my cousin",
            "my friend",
          ],
        },
        {
          id: "alternative",
          label: "Sugere outro dia ou outra data",
          cue: "How about Sunday instead? / Maybe next weekend? / Can we meet next week?",
          patterns: [
            "how about",
            "what about",
            "maybe next",
            "another day",
            "instead",
            "next week",
            "next weekend",
            "sunday",
            "can we meet",
            "let's do it",
          ],
        },
      ],
      bank: [
        { en: "Thanks for the invitation!", pt: "Obrigado pelo convite!" },
        { en: "I'd love to, but I have to work late.", pt: "Adoraria, mas tenho que trabalhar até tarde." },
        { en: "I can't, sorry. I already have plans.", pt: "Não posso, desculpe. Já tenho compromisso." },
        { en: "How about Sunday instead?", pt: "Que tal domingo, em vez disso?" },
        { en: "Maybe next weekend?", pt: "Talvez no próximo fim de semana?" },
      ],
      samples: [
        "Hi, Carla! Thanks for the invitation, I'd love to go. I can't on Friday, sorry — I have to work late. How about Sunday instead?",
        "Hello, Bea! I'd love to have dinner with you, but I'm going to visit my family on Friday. Maybe next weekend?",
      ],
    },
  ],
  task: {
    title: "Recuse e recupere o convite em voz alta",
    body:
      "Recuse um convite em voz alta usando as quatro partes: agradeça, diga que não pode, dê o motivo e sugira outro dia. Depois faça o papel de quem convidou e responda à sua sugestão: That sounds great! See you on Sunday! Por último, leia a mensagem que você escreveu como se estivesse mandando um áudio para a colega.",
  },
};

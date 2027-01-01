import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "I'm going to…",
  subtitle: "Planos para o futuro com going to e compromissos com o presente contínuo",
  goal:
    "Falar do que você vai fazer com going to, dizer o que está marcado com o presente contínuo e escrever um convite completo, com o que, o dia e a hora.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "escrita"],
  newWords: [
    { term: "going to", translation: "vai (plano, intenção)", note: "am/is/are + going to + verbo base" },
    { term: "tonight", translation: "hoje à noite", note: "fica no fim da frase" },
    { term: "tomorrow", translation: "amanhã" },
    { term: "next week", translation: "semana que vem" },
    { term: "this weekend", translation: "neste fim de semana" },
    { term: "meet", translation: "encontrar, encontrar-se com", note: "I'm meeting Ana on Friday" },
    { term: "invite", translation: "convidar", note: "invite a friend" },
    { term: "visit", translation: "visitar" },
    { term: "travel", translation: "viajar" },
    { term: "start", translation: "começar" },
    { term: "plan", translation: "plano, planejar" },
    { term: "busy", translation: "ocupado, sem tempo" },
  ],
  notebook: [
    {
      heading: "Plano com going to",
      body: [
        "Para falar de um plano ou de uma intenção, use am, is ou are + going to + verbo na base: I'm going to study tonight. She's going to visit her family. We're going to travel next month.",
        "O verbo depois de to fica sempre na base: going to go, going to study, going to travel. Não se diz “going to studying”.",
        "Na negativa, o not vem depois de am, is ou are: I'm not going to work tomorrow. Na pergunta, o verbo to be vai para a frente: Are you going to study tonight?",
      ],
      table: {
        columns: ["pessoa", "forma", "exemplo"],
        rows: [
          ["I", "I'm going to", "I'm going to rest tonight."],
          ["He", "He's going to", "He's going to buy a car."],
          ["We", "We're going to", "We're going to travel next week."],
          ["They", "They're not going to", "They're not going to work tomorrow."],
          ["You (pergunta)", "Are you going to…?", "Are you going to study tonight?"],
        ],
      },
    },
    {
      heading: "Compromisso marcado: o presente contínuo",
      body: [
        "Quando o plano já está marcado, com alguém, dia ou hora, o inglês costuma usar o presente contínuo: am, is ou are + verbo com -ing.",
        "I'm meeting Ana on Friday. We're having dinner at eight. She's seeing the dentist on Monday. O compromisso é tratado como algo que já está na agenda.",
        "Para perguntar o que alguém tem marcado: What are you doing this weekend? A resposta já vem com o programa e o dia: I'm going to the beach on Saturday.",
      ],
      table: {
        columns: ["tempo", "exemplo"],
        rows: [
          ["tonight", "I'm going to study tonight."],
          ["tomorrow", "We're meeting at the office tomorrow."],
          ["this weekend", "What are you doing this weekend?"],
          ["on Friday", "I'm having dinner with Ana on Friday."],
          ["next week", "They're traveling next week."],
        ],
      },
    },
    {
      heading: "Dois jeitos de falar do futuro",
      body: [
        "going to mostra o plano, a intenção: I'm going to study English tonight. (eu vou estudar, é o meu plano)",
        "O presente contínuo mostra o compromisso já marcado, com dia e hora: I'm meeting my sister on Saturday. (já está combinado)",
        "Na dúvida, as duas formas existem e muita gente usa uma pela outra. O importante é o verbo não mudar de pessoa e o tempo ficar no fim da frase.",
      ],
      examples: [
        { en: "I'm going to rest tonight. I'm not going to work.", pt: "Eu vou descansar hoje à noite. Não vou trabalhar." },
        { en: "We're meeting at seven tomorrow.", pt: "Nós vamos nos encontrar às sete amanhã." },
        { en: "What are you doing this weekend? — I'm going to visit my parents.", pt: "O que você vai fazer neste fim de semana? — Eu vou visitar os meus pais." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u2l1-a1",
      prompt: "I ___ going to study tonight.",
      options: ["am", "is", "are"],
      answer: 0,
      explanation:
        "Com I, o verbo to be é am: I'm going to study tonight. Is e are não combinam com I.",
    },
    {
      kind: "type",
      id: "a2u2l1-a2",
      prompt: "Complete: “She ___ going to visit her family next week.” (be)",
      answer: ["is"],
      explanation:
        "Com she, o verbo to be é is: She's going to visit her family. She is going to… é a forma completa.",
    },
    {
      kind: "build",
      id: "a2u2l1-a3",
      prompt: "Monte: “Nós vamos viajar no próximo mês.”",
      bank: ["We", "are", "going", "to", "travel", "next", "month", "will", "travelled"],
      answer: ["We", "are", "going", "to", "travel", "next", "month"],
      hint: "are going to + verbo na base; viajar = travel",
      explanation:
        "We are going to travel next month. Going to pede o verbo na base (travel) e o tempo no fim.",
    },
    {
      kind: "choice",
      id: "a2u2l1-a4",
      prompt: "What ___ you doing this weekend?",
      options: ["are", "do", "is"],
      answer: 0,
      explanation:
        "Compromisso marcado usa o presente contínuo: What are you doing this weekend?",
    },
    {
      kind: "type",
      id: "a2u2l1-a5",
      prompt:
        "Complete: “I'm ___ my sister on Saturday.” (meet — compromisso marcado)",
      answer: ["meeting"],
      explanation:
        "I'm meeting my sister on Saturday. O compromisso marcado pede am/is/are + verbo com -ing: meet → meeting.",
    },
    {
      kind: "build",
      id: "a2u2l1-a6",
      prompt: "Monte: “Eu vou estudar hoje à noite.”",
      bank: ["I", "am", "going", "to", "study", "tonight", "will", "studying"],
      answer: ["I", "am", "going", "to", "study", "tonight"],
      hint: "going to + study; tonight = hoje à noite",
      explanation:
        "I am going to study tonight. “I'm going to study tonight” é o mesmo, com a contração. O verbo fica na base.",
    },
    {
      kind: "choice",
      id: "a2u2l1-a7",
      prompt: "We ___ having dinner at eight.",
      options: ["are", "is", "do"],
      answer: 0,
      explanation:
        "We are having dinner at eight. Compromisso com hora marcada pede o presente contínuo: are + having.",
    },
    {
      kind: "type",
      id: "a2u2l1-a8",
      prompt: "Traduza para o inglês: “Ela não vai trabalhar amanhã.”",
      answer: [
        "she isn't going to work tomorrow",
        "she is not going to work tomorrow",
        "she's not going to work tomorrow",
      ],
      explanation:
        "She isn't going to work tomorrow. Na negativa do going to, o not vem depois de is: isn't going to + verbo base.",
    },
    {
      kind: "dictation",
      id: "a2u2l1-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "We are going to travel next week.",
      answer: [
        "we are going to travel next week",
        "we're going to travel next week",
      ],
      hint: "going to + travel; next week fecha a frase",
      explanation:
        "We are going to travel next week. Going to mostra o plano e o verbo travel fica na base.",
    },
    {
      kind: "speak",
      id: "a2u2l1-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I'm meeting my friends on Friday.",
      hint: "meeting sai como uma palavra só; on Friday no fim",
      explanation:
        "Se o microfone perdeu o on Friday, repita só “on Friday” e depois a frase inteira. Meeting leva -ing porque o encontro já está marcado.",
    },
    {
      kind: "order",
      id: "a2u2l1-a11",
      prompt:
        "Coloque a conversa em ordem: alguém pergunta o que você vai fazer no fim de semana.",
      bank: [
        "I'm going to visit my parents on Sunday.",
        "Nice! And are you free on Saturday?",
        "What are you going to do this weekend?",
        "Yes, I am. We can have lunch together.",
      ],
      answer: [
        "What are you going to do this weekend?",
        "I'm going to visit my parents on Sunday.",
        "Nice! And are you free on Saturday?",
        "Yes, I am. We can have lunch together.",
      ],
      hint: "a pergunta sobre o fim de semana abre; a pergunta sobre sábado vem depois da resposta",
      explanation:
        "A conversa abre com What are you going to do…?, segue com o plano de domingo, pergunta se sábado está livre e fecha com a resposta curta Yes, I am e o convite para o almoço.",
    },
    {
      kind: "invite",
      id: "a2u2l1-a12",
      prompt:
        "Escreva um convite para um jantar na sua casa no sábado à noite. A mensagem precisa ter todas as partes do checklist.",
      move: "invite",
      situation:
        "Você vai fazer um jantar na sua casa no sábado, às sete da noite, e quer chamar um amigo. Escreva a mensagem: faça o convite, diga o programa, o dia e a hora e peça uma resposta.",
      minWords: 18,
      explanation:
        "Um convite completo tem o chamado (Would you like to…?), o programa (dinner, barbecue…), o dia e a hora (on Saturday, at seven) e um pedido de resposta (Let me know…). O presente contínuo fala do que já está marcado: I'm having dinner….",
      checklist: [
        {
          id: "call",
          label: "Faz o convite",
          cue: "Use Would you like to…?, Do you want to…?, Are you free…? ou I'm having…",
          patterns: [
            "would you like",
            "do you want",
            "are you free",
            "how about",
            "i'd like to invite",
            "i want to invite",
            "i'm having",
            "i am having",
          ],
        },
        {
          id: "event",
          label: "Diz qual é o programa",
          cue: "dinner, barbecue, lunch, party ou outro evento",
          patterns: [
            "dinner",
            "barbecue",
            "lunch",
            "party",
            "brunch",
            "movie",
            "concert",
          ],
        },
        {
          id: "when",
          label: "Diz o dia e a hora",
          cue: "on Saturday, at seven, this Saturday…",
          patterns: [
            "saturday",
            "sunday",
            "friday",
            "tonight",
            "tomorrow",
            "at \\d",
            "at (one|two|three|four|five|six|seven|eight|nine|ten)",
          ],
        },
        {
          id: "reply",
          label: "Pede uma resposta",
          cue: "Let me know, Can you come?, Are you in? ou Please confirm.",
          patterns: [
            "let me know",
            "can you come",
            "are you in",
            "tell me",
            "confirm",
            "can you make it",
          ],
        },
      ],
      bank: [
        { en: "I'm having a dinner at my place on Saturday.", pt: "Vou fazer um jantar na minha casa no sábado." },
        { en: "Would you like to come?", pt: "Você gostaria de vir?" },
        { en: "We're going to start at seven.", pt: "Nós vamos começar às sete." },
        { en: "Are you free on Saturday night?", pt: "Você está livre no sábado à noite?" },
        { en: "Let me know if you can come.", pt: "Me avise se você puder vir." },
      ],
      samples: [
        "Hi, Ana! I'm having a dinner at my place on Saturday, at seven. Would you like to come? Let me know if you can make it.",
        "Hey, Ben! Are you free on Saturday night? I'm going to cook dinner at home and you are invited. Let me know!",
      ],
    },
  ],
  task: {
    title: "Conte os seus planos em voz alta",
    body:
      "Diga em voz alta cinco coisas que você vai fazer nesta semana, com going to: I'm going to…, I'm going to…. Depois conte um compromisso que já está marcado, com dia e hora, no presente contínuo: I'm meeting… on…. Por último, leia o convite que você escreveu como se estivesse falando com o seu amigo.",
  },
};

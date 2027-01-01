import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "Are you free on Friday?",
  subtitle: "Fazer um convite, aceitar e combinar dia, hora e lugar",
  goal:
    "Fazer um convite com Would you like to…?, Do you want to…?, How about…? e Shall we…?, aceitar com I'd love to ou That sounds great e fechar a resposta de um convite.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "escrita"],
  newWords: [
    { term: "free", translation: "livre, disponível", note: "Are you free on Friday?" },
    { term: "invite", translation: "convidar" },
    { term: "invitation", translation: "convite", note: "Thanks for the invitation!" },
    { term: "Would you like to…?", translation: "Você gostaria de…?" },
    { term: "How about…?", translation: "Que tal…?", note: "How about dinner on Saturday?" },
    { term: "Shall we…?", translation: "Vamos…? (sugestão)", note: "Shall we meet at seven?" },
    { term: "I'd love to", translation: "Adoraria", note: "resposta comum para aceitar" },
    { term: "That sounds great", translation: "Isso parece ótimo" },
    { term: "count me in", translation: "pode contar comigo" },
    { term: "What time", translation: "a que horas" },
    { term: "meet up", translation: "se encontrar" },
    { term: "join", translation: "juntar-se, participar" },
  ],
  notebook: [
    {
      heading: "Fazer o convite",
      body: [
        "Would you like to…? é o convite mais educado: Would you like to come to my party? O verbo depois de to fica na base.",
        "Do you want to…? é mais direto e comum entre amigos: Do you want to see a movie? Are you free…? checa a agenda antes: Are you free on Friday night?",
        "How about + coisa (ou verbo com -ing) sugere o programa: How about dinner on Saturday? How about going to the cinema? Shall we + verbo na base propõe a hora ou o lugar: Shall we meet at seven?",
      ],
      table: {
        columns: ["convite", "exemplo"],
        rows: [
          ["Would you like to…?", "Would you like to come to my party?"],
          ["Do you want to…?", "Do you want to see a movie?"],
          ["Are you free…?", "Are you free on Friday night?"],
          ["How about…?", "How about dinner on Saturday?"],
          ["Shall we…?", "Shall we meet at seven?"],
        ],
      },
    },
    {
      heading: "Aceitar o convite",
      body: [
        "Para aceitar, use uma resposta curta e simpática: I'd love to. / Sure, that sounds great. / Yes, count me in. / That sounds good.",
        "Depois de aceitar, confirme a hora ou pergunte: What time? / How about eight? / Let's meet at seven.",
        "I'd love to é a resposta mais comum. O to fica no fim quando o verbo já foi dito: “Would you like to see a movie?” — “Yes, I'd love to.”",
      ],
      table: {
        columns: ["você ouve", "você responde"],
        rows: [
          ["Are you free on Saturday?", "Sure! What time?"],
          ["Would you like to see a movie?", "I'd love to."],
          ["How about dinner at seven?", "That sounds great."],
          ["Shall we meet at the café?", "Yes, count me in."],
        ],
      },
    },
    {
      heading: "Combinar dia, hora e lugar",
      body: [
        "Para saber a hora: What time does it start? Para propor: How about seven? / Let's meet at seven in front of the cinema.",
        "Verbo depois de Let's fica na base: Let's meet, Let's go, Let's have dinner. Nada de “Let's meeting”.",
        "Feche com uma frase simpática: See you there! / I'm going to bring dessert. / Can't wait!",
      ],
      examples: [
        { en: "Are you free on Saturday? — Yes, I am. What time?", pt: "Você está livre no sábado? — Estou. A que horas?" },
        { en: "Would you like to come to my party? — I'd love to!", pt: "Você gostaria de vir à minha festa? — Adoraria!" },
        { en: "Shall we meet in front of the cinema at eight?", pt: "Vamos nos encontrar na frente do cinema às oito?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u2l2-a1",
      prompt: "___ you like to come to my party?",
      options: ["Would", "Do", "Are"],
      answer: 0,
      explanation:
        "Would you like to come…? é o convite educado; o verbo come fica na base. Do pediria want e Are pediria free.",
    },
    {
      kind: "type",
      id: "a2u2l2-a2",
      prompt: "Complete: “Are you ___ on Friday night?” (livre)",
      answer: ["free"],
      explanation:
        "Are you free on Friday night? Free é “livre, disponível” — a pergunta checa a agenda antes do convite.",
    },
    {
      kind: "build",
      id: "a2u2l2-a3",
      prompt: "Monte: “Você quer ver um filme comigo?”",
      bank: ["Do", "you", "want", "to", "see", "a", "movie", "with", "me", "seeing"],
      answer: ["Do", "you", "want", "to", "see", "a", "movie", "with", "me"],
      hint: "Do you want to + verbo na base; filme = movie",
      explanation:
        "Do you want to see a movie with me? O verbo depois de to fica na base (see), não em seeing.",
    },
    {
      kind: "choice",
      id: "a2u2l2-a4",
      prompt: "“Would you like to see a movie?” — “Yes, I'd love ___.”",
      options: ["to", "too", "so"],
      answer: 0,
      explanation:
        "I'd love to. O to fica no fim porque o verbo já foi dito na pergunta; too significa “também”.",
    },
    {
      kind: "type",
      id: "a2u2l2-a5",
      prompt: "Complete: “___ about dinner on Saturday?” (Que tal)",
      answer: ["how"],
      explanation:
        "How about dinner on Saturday? How about sugere o programa; depois de about cabe uma coisa (dinner) ou um verbo com -ing.",
    },
    {
      kind: "build",
      id: "a2u2l2-a6",
      prompt: "Monte: “Vamos nos encontrar às sete?”",
      bank: ["Shall", "we", "meet", "at", "seven", "meeting", "do"],
      answer: ["Shall", "we", "meet", "at", "seven"],
      hint: "Shall we + verbo na base; às sete = at seven",
      explanation:
        "Shall we meet at seven? Shall we abre a sugestão e o verbo fica na base (meet), não em meeting.",
    },
    {
      kind: "choice",
      id: "a2u2l2-a7",
      prompt: "“That sounds great! ___ time?” — “At eight.”",
      options: ["What", "Which", "Who"],
      answer: 0,
      explanation:
        "What time? é o jeito pronto de perguntar a hora. Which pede uma escolha e Who pergunta quem.",
    },
    {
      kind: "type",
      id: "a2u2l2-a8",
      prompt: "Traduza para o inglês: “Pode contar comigo.”",
      answer: ["count me in"],
      explanation:
        "Count me in. é o jeito informal de aceitar: pode contar comigo. Também vale “I'm in!”.",
    },
    {
      kind: "dictation",
      id: "a2u2l2-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Would you like to have dinner with us on Friday?",
      answer: ["would you like to have dinner with us on friday"],
      hint: "Would you like to + have dinner; on Friday fecha a pergunta",
      explanation:
        "Would you like to have dinner with us on Friday? Would you like to abre o convite e o verbo have fica na base.",
    },
    {
      kind: "speak",
      id: "a2u2l2-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Are you free on Saturday night?",
      hint: "Are you free soa junto; night termina com o som do t",
      explanation:
        "Se o microfone perdeu o on Saturday night, repita só “on Saturday night” e depois a pergunta inteira. Free precisa sair comprido, sem parecer “three”.",
    },
    {
      kind: "context",
      id: "a2u2l2-a11",
      prompt:
        "Responda em contexto: aceite o convite e pergunte a hora.",
      context: "Do you want to see a movie tonight?",
      answer: [
        "i'd love to. what time?",
        "sure, i'd love to. what time?",
        "yes, i'd love to. what time?",
        "i'd love to what time",
        "sure what time?",
        "yes what time?",
      ],
      hint: "I'd love to. + What time?",
      explanation:
        "I'd love to. What time? I'd love to aceita o convite e What time? pergunta a hora — as duas frases resolvem a resposta.",
    },
    {
      kind: "invite",
      id: "a2u2l2-a12",
      prompt:
        "Responda ao convite: aceite e combine a hora. A mensagem precisa ter todas as partes do checklist.",
      move: "accept",
      situation:
        "Um amigo convidou você para ver um filme no sábado à noite. Você quer muito ir. Escreva a resposta: aceite com entusiasmo, diga o programa, combine ou pergunte a hora e feche com uma despedida.",
      minWords: 18,
      explanation:
        "Para aceitar: I'd love to. / That sounds great! / Count me in. Depois confirme o programa (the movie), pergunte ou proponha a hora (What time? / at eight) e feche (See you there! / Thanks for inviting me!).",
      checklist: [
        {
          id: "accept",
          label: "Aceita o convite",
          cue: "I'd love to. / That sounds great. / Sure! / Count me in.",
          patterns: [
            "i'd love to",
            "i would love to",
            "that sounds great",
            "sounds great",
            "sounds good",
            "count me in",
            "yes, i'd",
            "sure",
          ],
        },
        {
          id: "event",
          label: "Diz o programa",
          cue: "the movie, the film, the concert, the party…",
          patterns: ["movie", "film", "concert", "dinner", "party", "show", "game"],
        },
        {
          id: "time",
          label: "Combina ou pergunta a hora",
          cue: "What time…?, at eight, at seven, on Saturday night…",
          patterns: [
            "what time",
            "at \\d",
            "at (one|two|three|four|five|six|seven|eight|nine|ten)",
            "saturday",
            "seven",
            "eight",
            "nine",
            "six",
          ],
        },
        {
          id: "close",
          label: "Fecha com uma despedida ou agradecimento",
          cue: "See you there! / Thanks for inviting me! / Can't wait!",
          patterns: [
            "see you",
            "thanks for",
            "thank you for",
            "can't wait",
            "looking forward",
          ],
        },
      ],
      bank: [
        { en: "Thanks for inviting me!", pt: "Obrigado por me convidar!" },
        { en: "I'd love to see the movie.", pt: "Adoraria ver o filme." },
        { en: "That sounds great.", pt: "Isso parece ótimo." },
        { en: "What time does it start?", pt: "A que horas começa?" },
        { en: "See you there!", pt: "Até lá!" },
      ],
      samples: [
        "Hi, Ben! Thanks for the invitation. I'd love to see the movie on Saturday. What time does it start? See you there!",
        "Hey, Nina! That sounds great. I'd love to go to the movies with you. Is eight OK? Can't wait!",
      ],
    },
  ],
  task: {
    title: "Faça e aceite um convite em voz alta",
    body:
      "Convide alguém em voz alta de duas formas: Would you like to…? e How about…? Depois responda ao seu próprio convite aceitando, com I'd love to e uma pergunta de hora. Por último, leia a resposta que você escreveu como se estivesse falando ao telefone com o seu amigo.",
  },
};

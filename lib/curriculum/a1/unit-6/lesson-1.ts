import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "I was at home yesterday",
  subtitle: "Contar o que aconteceu com was e were",
  goal:
    "Falar do passado com was e were: dizer onde você estava e como foi, negar com wasn't e weren't, perguntar Was…? e Were…? e responder curto.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "yesterday", translation: "ontem" },
    { term: "last night", translation: "ontem à noite" },
    { term: "last week", translation: "semana passada" },
    { term: "last weekend", translation: "fim de semana passado" },
    { term: "two days ago", translation: "dois dias atrás" },
    { term: "was", translation: "era, estava (I, he, she, it)" },
    { term: "were", translation: "era, estava (you, we, they)" },
    {
      term: "wasn't",
      translation: "não era, não estava",
      note: "was not; vale para I, he, she, it",
    },
    {
      term: "weren't",
      translation: "não era, não estava",
      note: "were not; vale para you, we, they",
    },
    { term: "busy", translation: "ocupado" },
    { term: "at home", translation: "em casa" },
    { term: "at work", translation: "no trabalho" },
    { term: "out", translation: "fora (de casa)" },
    { term: "party", translation: "festa" },
  ],
  notebook: [
    {
      heading: "was ou were: quem é quem",
      body: [
        "No passado, o to be tem duas formas: was e were. I, he, she e it levam was; you, we e they levam were.",
        "O passado serve para o que já aconteceu e fechou: yesterday, last night, last week, two days ago.",
        "O resto da frase não muda: I was at work. She was tired. They were at the party.",
      ],
      table: {
        columns: ["sujeito", "passado", "exemplo"],
        rows: [
          ["I / he / she / it", "was", "I was at home last night."],
          ["you / we / they", "were", "They were at work yesterday."],
        ],
      },
    },
    {
      heading: "negar e perguntar",
      body: [
        "Na negativa, o not entra logo depois de was ou were. Na fala, quase sempre vira uma palavra só: wasn't (was not) e weren't (were not).",
        "Na pergunta, was ou were passa na frente do sujeito: Was she at work? Were you at home?",
        "A resposta curta repete só was ou were, sem o resto da frase: Yes, she was. / No, I wasn't. / Yes, they were.",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "She was at the station."],
          ["negativa", "She wasn't at the station."],
          ["pergunta", "Was she at the station?"],
          ["resposta curta", "Yes, she was. / No, she wasn't."],
        ],
      },
    },
    {
      heading: "quando foi: yesterday, last, ago",
      body: [
        "yesterday, last night e last week ficam no fim da frase, sem preposição: I was at home yesterday.",
        "last vem antes da palavra: last night, last week, last weekend. Não se diz “the last week” para “semana passada”.",
        "ago vem depois do tempo: two days ago, ten minutes ago. E é sempre no fim: She was at work two days ago.",
      ],
      examples: [
        { en: "Were you at home last night? — No, I wasn't. I was out.", pt: "Você estava em casa ontem à noite? — Não. Estava na rua." },
        { en: "The party was great, but I was very tired.", pt: "A festa foi ótima, mas eu estava muito cansado." },
        { en: "They weren't at work two days ago.", pt: "Eles não estavam no trabalho dois dias atrás." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u6l1-a1",
      prompt: "I ___ at home last night.",
      options: ["was", "were", "am"],
      answer: 0,
      explanation:
        "I leva was no passado: I was at home. O am é presente e were é para you, we e they.",
    },
    {
      kind: "build",
      id: "u6l1-a2",
      prompt: "Monte: “Eles estavam no trabalho ontem.”",
      bank: ["They", "were", "at", "work", "yesterday", "was"],
      answer: ["They", "were", "at", "work", "yesterday"],
      hint: "they pede were",
      explanation:
        "They were at work yesterday. They leva were; was ficaria só com I, he, she ou it.",
    },
    {
      kind: "type",
      id: "u6l1-a3",
      prompt: "Complete: “She ___ tired last night.” (estava)",
      answer: ["was"],
      explanation:
        "She leva was: She was tired last night. O were não combina com she.",
    },
    {
      kind: "choice",
      id: "u6l1-a4",
      prompt: "We ___ at the station two days ago.",
      options: ["was", "were", "are"],
      answer: 1,
      explanation:
        "We leva were no passado: We were at the station. Two days ago mostra que é passado, então are não entra.",
    },
    {
      kind: "build",
      id: "u6l1-a5",
      prompt: "Monte: “Eu não estava em casa ontem à noite.”",
      bank: ["I", "wasn't", "at", "home", "last", "night", "weren't"],
      answer: ["I", "wasn't", "at", "home", "last", "night"],
      hint: "I com was; a negativa fica em uma palavra só: wasn't",
      explanation:
        "I wasn't at home last night. A negativa de was é wasn't; weren't só serve para you, we e they.",
    },
    {
      kind: "type",
      id: "u6l1-a6",
      prompt: "Traduza para o inglês: “Eles não estavam ocupados.”",
      answer: ["they weren't busy", "they were not busy"],
      explanation:
        "They weren't busy. They pede were, e a negativa pode ser weren't (forma falada) ou were not.",
    },
    {
      kind: "choice",
      id: "u6l1-a7",
      prompt: "“___ you at work yesterday?” — “Yes, I was.”",
      options: ["Was", "Were", "Are"],
      answer: 1,
      explanation:
        "You leva were, então a pergunta é Were you…? A resposta curta usa was porque o sujeito virou I.",
    },
    {
      kind: "build",
      id: "u6l1-a8",
      prompt: "Monte: “Ela estava na festa?”",
      bank: ["Was", "she", "at", "the", "party", "were"],
      answer: ["Was", "she", "at", "the", "party"],
      hint: "na pergunta, was vem antes de she",
      explanation:
        "Was she at the party? Na pergunta, was passa na frente do sujeito; were é para you, we e they.",
    },
    {
      kind: "dictation",
      id: "u6l1-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I was at home last night.",
      answer: ["i was at home last night"],
      hint: "o sujeito é I: o verbo é was",
      explanation:
        "I was at home last night. O passado está em was, e last night fecha a frase.",
    },
    {
      kind: "speak",
      id: "u6l1-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Were you at work yesterday?",
      hint: "were you soa como uma palavra só",
      explanation:
        "Se o microfone perdeu o yesterday, repita só “yesterday” e depois a pergunta inteira. O were precisa sair no começo.",
    },
    {
      kind: "transform",
      id: "u6l1-a11",
      prompt: "Transforme a frase para a negativa.",
      source: "She was at the station.",
      target: "negative",
      answer: ["she wasn't at the station", "she was not at the station"],
      hint: "was + not = wasn't",
      explanation:
        "Na negativa, o not entra logo depois de was: She wasn't at the station. Wasn't e was not valem igual.",
    },
    {
      kind: "order",
      id: "u6l1-a12",
      prompt:
        "Coloque o diálogo em ordem: você pergunta como foi a noite de ontem.",
      bank: [
        "Was it busy?",
        "Oh no! See you tomorrow.",
        "Were you at home last night?",
        "Yes, it was. It was very busy.",
        "No, I wasn't. I was at the station.",
      ],
      answer: [
        "Were you at home last night?",
        "No, I wasn't. I was at the station.",
        "Was it busy?",
        "Yes, it was. It was very busy.",
        "Oh no! See you tomorrow.",
      ],
      hint: "a pergunta abre; a resposta curta vem antes da explicação",
      explanation:
        "A conversa abre com Were you…?, segue com a resposta curta e a explicação, depois Was it busy? com a resposta, e fecha com a reação.",
    },
  ],
  task: {
    title: "Conte onde você estava ontem",
    body:
      "Diga em voz alta, sem ler, quatro frases sobre ontem: onde você estava às oito da noite (I was at…), como você estava (I was tired / busy), uma negativa (I wasn't at…) e uma pergunta para alguém (Were you at…?). Depois responda a pergunta com Yes, I was ou No, I wasn't.",
  },
};

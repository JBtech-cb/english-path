import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "Was it fun? Are you going to go?",
  subtitle: "Passado e planos na mesma conversa",
  goal:
    "Juntar was/were e going to: perguntar como foi o passado, usar there was e there were, e falar do que vai acontecer com be going to be.",
  minutes: 14,
  skills: ["gramatica", "vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "how was it", translation: "como foi" },
    { term: "fun", translation: "divertido" },
    { term: "great", translation: "ótimo" },
    { term: "boring", translation: "chato, sem graça" },
    { term: "there was", translation: "havia, teve (singular)" },
    { term: "there were", translation: "havia, teve (plural)" },
    { term: "concert", translation: "show, concerto" },
    { term: "gym", translation: "academia" },
    { term: "park", translation: "parque" },
    { term: "test", translation: "prova, teste" },
    { term: "be going to be", translation: "vai estar" },
    { term: "good luck", translation: "boa sorte" },
  ],
  notebook: [
    {
      heading: "there was e there were",
      body: [
        "O passado de there is / there are é there was / there were. There was a party last night. There were many people at the concert.",
        "there was fica com lugar ou coisa no singular; there were com plural.",
        "Na negativa: there wasn't (There wasn't a party) e there weren't (There weren't many people). Na pergunta, was ou were vai na frente de there: Was there a party? Were there many people?",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "There was a concert at the park."],
          ["negativa", "There weren't many people."],
          ["pergunta", "Was there a party at the hotel?"],
          ["resposta curta", "Yes, there was. / No, there weren't."],
        ],
      },
    },
    {
      heading: "foi ou vai ser?",
      body: [
        "was e were olham para trás: yesterday, last night, last week. going to olha para frente: tonight, tomorrow, next week.",
        "As duas ideias cabem na mesma conversa: I was at home last night, and I'm going to stay at home tonight too.",
        "A pergunta combina com o tempo: How was your weekend? (já passou) e What are you going to do next weekend? (ainda vem).",
      ],
      examples: [
        { en: "How was the concert? — It was great!", pt: "Como foi o show? — Foi ótimo!" },
        { en: "There were twenty people at the party.", pt: "Havia vinte pessoas na festa." },
        { en: "I was at the gym yesterday, and I'm going to go again tomorrow.", pt: "Eu estava na academia ontem, e vou de novo amanhã." },
      ],
    },
    {
      heading: "be going to be: vai estar",
      body: [
        "Quando o plano é estar em algum lugar, o verbo depois de going to também é be: I'm going to be at work tomorrow. She's going to be at home tonight.",
        "A pergunta é Are you going to be at…? e a resposta curta é Yes, I am. / No, I'm not.",
        "Em inglês informal, “go again” aparece como “going to go”: I'm going to go to the gym tomorrow. Está certo e é o que mais se ouve.",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "I'm going to be at work tomorrow."],
          ["negativa", "She isn't going to be at the party."],
          ["pergunta", "Are you going to be at home tonight?"],
        ],
      },
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u6l3-a1",
      prompt: "There ___ a party at the hotel last night.",
      options: ["was", "were", "is"],
      answer: 0,
      explanation:
        "There was para uma festa (singular) no passado. There were pediria plural, e is é presente.",
    },
    {
      kind: "build",
      id: "u6l3-a2",
      prompt: "Monte: “Havia muitas pessoas no show.”",
      bank: ["There", "were", "many", "people", "at", "the", "concert", "was"],
      answer: ["There", "were", "many", "people", "at", "the", "concert"],
      hint: "people é plural: there were",
      explanation:
        "There were many people at the concert. People é plural em inglês, então o verbo vai para were.",
    },
    {
      kind: "type",
      id: "u6l3-a3",
      prompt: "Complete: “She ___ at the gym yesterday.” (estava)",
      answer: ["was"],
      explanation:
        "She leva was no passado: She was at the gym yesterday. Yesterday mostra que o tempo é passado.",
    },
    {
      kind: "choice",
      id: "u6l3-a4",
      prompt: "“How ___ your weekend?” — “It was great!”",
      options: ["was", "were", "is"],
      answer: 0,
      explanation:
        "Weekend é singular e a resposta usa was (It was great), então a pergunta é How was…?",
    },
    {
      kind: "build",
      id: "u6l3-a5",
      prompt: "Monte: “Eu vou estar em casa hoje à noite.”",
      bank: ["I'm", "going", "to", "be", "at", "home", "tonight", "was"],
      answer: ["I'm", "going", "to", "be", "at", "home", "tonight"],
      hint: "vai estar = going to be",
      explanation:
        "I'm going to be at home tonight. O be entra depois de going to: be going to be. Não se diz “going to am”.",
    },
    {
      kind: "type",
      id: "u6l3-a6",
      prompt: "Traduza para o inglês: “Havia uma festa na escola.”",
      answer: ["there was a party at school", "there was a party at the school"],
      explanation:
        "There was a party at school. Uma festa é singular, então there was; o lugar entra com at.",
    },
    {
      kind: "choice",
      id: "u6l3-a7",
      prompt: "“Were you at the concert?” — “No, I ___.”",
      options: ["wasn't", "weren't", "didn't"],
      answer: 0,
      explanation:
        "A resposta curta repete o be com o novo sujeito: No, I wasn't. O weren't é para you, we e they, e didn't pede verbo depois.",
    },
    {
      kind: "build",
      id: "u6l3-a8",
      prompt: "Monte: “Você vai estar no trabalho amanhã?”",
      bank: ["Are", "you", "going", "to", "be", "at", "work", "tomorrow", "were"],
      answer: ["Are", "you", "going", "to", "be", "at", "work", "tomorrow"],
      hint: "vai estar = going to be; pergunta começa com Are you",
      explanation:
        "Are you going to be at work tomorrow? A pergunta começa com are, e o be entra depois de going to.",
    },
    {
      kind: "dictation",
      id: "u6l3-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "There were twenty people at the party.",
      answer: ["there were twenty people at the party"],
      hint: "twenty people é plural: were",
      explanation:
        "There were twenty people at the party. O plural people pede were, e o número twenty vem antes de people.",
    },
    {
      kind: "speak",
      id: "u6l3-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I'm going to be at the gym tomorrow.",
      hint: "going to be: junte going to e be",
      explanation:
        "Se o microfone perdeu o going to, repita só “going to” e depois a frase inteira. O be depois de to é o verbo principal.",
    },
    {
      kind: "transform",
      id: "u6l3-a11",
      prompt: "Transforme a frase para a pergunta.",
      source: "There was a party at the hotel.",
      target: "question",
      answer: ["was there a party at the hotel"],
      hint: "there was → was there?",
      explanation:
        "Na pergunta, was passa na frente de there: Was there a party at the hotel? A resposta curta é Yes, there was.",
    },
    {
      kind: "order",
      id: "u6l3-a12",
      prompt:
        "Coloque o diálogo em ordem: você pergunta como foi o fim de semana e o que vem depois.",
      bank: [
        "Nice! Are you going to go again next week?",
        "Good luck!",
        "How was your weekend?",
        "No, I'm not. I'm going to study for my test.",
        "It was great. There was a concert at the park.",
      ],
      answer: [
        "How was your weekend?",
        "It was great. There was a concert at the park.",
        "Nice! Are you going to go again next week?",
        "No, I'm not. I'm going to study for my test.",
        "Good luck!",
      ],
      hint: "o passado abre; a pergunta com Are you going to vem depois",
      explanation:
        "A conversa abre com How was…?, conta o que houve com There was, pergunta o plano com Are you going to…?, recebe a negativa com o plano e fecha com Good luck!",
    },
  ],
  task: {
    title: "Ontem e amanhã na mesma conversa",
    body:
      "Fale sozinho, sem ler, cinco frases: conte como foi seu último fim de semana com was/were e There was, depois diga dois planos com I'm going to e uma negativa com I'm not going to. No fim, transforme o plano em pergunta (Are you going to…?) e responda em voz alta.",
  },
};

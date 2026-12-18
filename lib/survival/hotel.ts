import type { Lesson } from "@/lib/curriculum/types";

export const hotel: Lesson = {
  slug: "hotel",
  number: 4,
  title: "At the hotel",
  subtitle: "Fazer o check-in, entender o quarto e perguntar o que está incluído",
  goal:
    "Chegar na recepção com reserva, dar seu nome, receber a chave e perguntar sobre café, wi-fi e horário de saída.",
  minutes: 7,
  skills: ["vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "reservation", translation: "reserva" },
    { term: "check-in", translation: "entrada no hotel" },
    { term: "check-out", translation: "saída do hotel" },
    { term: "included", translation: "incluído" },
    { term: "key", translation: "chave" },
    { term: "lift", translation: "elevador" },
    { term: "floor", translation: "andar" },
    { term: "balcony", translation: "sacada" },
  ],
  notebook: [
    {
      heading: "Na recepção",
      body: [
        "Chegue dizendo I have a reservation for two nights ou I'd like to check in. A recepção pergunta o nome: What's your name, please?",
        "Para pedir algo com educação, use Could I have…? ou I'd like…: Could I have the room key? I'd like a room with a view.",
      ],
      examples: [
        { en: "I have a reservation for two nights.", pt: "Tenho uma reserva para duas noites." },
        { en: "Could I have the room key?", pt: "Eu poderia pegar a chave do quarto?" },
      ],
    },
    {
      heading: "Perguntar sobre o quarto",
      body: [
        "Perguntas com have pedem does: Does the room have wi-fi? Na resposta, o andar usa on: on the third floor.",
        "Café da manhã incluído é Is breakfast included? O horário de saída é What time is check-out?",
      ],
      examples: [
        { en: "Does the room have wi-fi?", pt: "O quarto tem wi-fi?" },
        { en: "Is breakfast included?", pt: "O café da manhã está incluído?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "sv-ht-a1",
      prompt: "I have a ___ for two nights.",
      options: ["reservation", "reserve", "reserved"],
      answer: 0,
      explanation:
        "I have a reservation for two nights. Depois de a, o substantivo é reservation.",
    },
    {
      kind: "build",
      id: "sv-ht-a2",
      prompt: "Monte: “Eu gostaria de fazer o check-in.”",
      bank: ["I'd", "like", "to", "check", "in", "make"],
      answer: ["I'd", "like", "to", "check", "in"],
      hint: "check-in é a expressão inteira",
      explanation:
        "I'd like to check in. Check in é o verbo; o substantivo é check-in.",
    },
    {
      kind: "type",
      id: "sv-ht-a3",
      prompt: "Complete: “Is breakfast ___?” (incluído)",
      answer: ["included"],
      explanation:
        "Is breakfast included? Included é o particípio de include: está incluído.",
    },
    {
      kind: "context",
      id: "sv-ht-a4",
      prompt: "Responda: sim, em nome de Ana Souza.",
      context: "Welcome! Do you have a reservation?",
      answer: [
        "yes, in the name of ana souza",
        "yes, under the name of ana souza",
        "yes, i have a reservation in the name of ana souza",
      ],
      explanation:
        "Yes, in the name of Ana Souza. In the name of (ou under the name of) é “em nome de”.",
    },
    {
      kind: "choice",
      id: "sv-ht-a5",
      prompt: "What time is check-___?",
      options: ["out", "off", "away"],
      answer: 0,
      explanation:
        "What time is check-out? Check-out é a saída do hotel; check-in é a entrada.",
    },
    {
      kind: "build",
      id: "sv-ht-a6",
      prompt: "Monte: “O quarto tem wi-fi?”",
      bank: ["Does", "the", "room", "have", "wi-fi", "is"],
      answer: ["Does", "the", "room", "have", "wi-fi"],
      hint: "pergunta com have pede does",
      explanation:
        "Does the room have wi-fi? Na pergunta com have, o does vai na frente e o have fica na forma base.",
    },
    {
      kind: "dictation",
      id: "sv-ht-a7",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Your room is on the third floor.",
      answer: ["your room is on the third floor"],
      hint: "floor = andar",
      explanation:
        "Your room is on the third floor. Andar de hotel usa on: on the third floor.",
    },
    {
      kind: "type",
      id: "sv-ht-a8",
      prompt: "Complete: “Could I have the room ___?” (a chave do quarto)",
      answer: ["key"],
      explanation:
        "Could I have the room key? Could I have…? é o jeito educado de pedir.",
    },
    {
      kind: "choice",
      id: "sv-ht-a9",
      prompt: "“Is there a lift?” — “Yes, it's ___ the left.”",
      options: ["on", "in", "at"],
      answer: 0,
      explanation:
        "It's on the left. On the left e on the right são as formas fixas para lado.",
    },
    {
      kind: "speak",
      id: "sv-ht-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I'd like a room with a view.",
      hint: "with a view sai junto",
      explanation:
        "Se o microfone perdeu view, repita só “a view” e depois a frase inteira.",
    },
    {
      kind: "transform",
      id: "sv-ht-a11",
      prompt: "Transforme a frase para a negativa.",
      source: "The room has a balcony.",
      target: "negative",
      answer: [
        "the room doesn't have a balcony",
        "the room does not have a balcony",
      ],
      hint: "com has, a negativa pede doesn't have",
      explanation:
        "The room doesn't have a balcony. No presente simples, a negativa de has é doesn't have (ou does not have).",
    },
    {
      kind: "order",
      id: "sv-ht-a12",
      prompt: "Coloque o diálogo em ordem: fazer o check-in no hotel.",
      bank: [
        "Good evening. Welcome to the hotel.",
        "Hello. I have a reservation for two nights.",
        "What's your name, please?",
        "It's Ana Souza.",
        "Here is your key. Your room is 204.",
        "Thank you.",
      ],
      answer: [
        "Good evening. Welcome to the hotel.",
        "Hello. I have a reservation for two nights.",
        "What's your name, please?",
        "It's Ana Souza.",
        "Here is your key. Your room is 204.",
        "Thank you.",
      ],
      hint: "a recepção abre; a chave vem por último",
      explanation:
        "A conversa abre com a recepção, você diz que tem reserva, informa o nome e recebe a chave e o número do quarto.",
    },
  ],
  task: {
    title: "Seu check-in em voz alta",
    body:
      "Faça o check-in sozinho em voz alta: diga que tem reserva para duas noites, dê seu nome e pergunte três coisas — se o café está incluído, se o quarto tem wi-fi e que horas é o check-out. Depois responda como se fosse a recepcionista.",
  },
};

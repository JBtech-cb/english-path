import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "Can I have a coffee?",
  subtitle: "Pedir comida e bebida sem soar grosseiro",
  goal:
    "Fazer um pedido em um café ou lanchonete usando I'd like e Can I have, com please, e entender a pergunta de volta.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "menu", translation: "cardápio" },
    { term: "order", translation: "pedido; pedir" },
    { term: "coffee", translation: "café" },
    { term: "tea", translation: "chá" },
    { term: "water", translation: "água" },
    { term: "juice", translation: "suco" },
    { term: "glass", translation: "copo" },
    { term: "piece", translation: "pedaço, fatia" },
    { term: "cake", translation: "bolo" },
    { term: "sugar", translation: "açúcar" },
    { term: "sandwich", translation: "sanduíche" },
    {
      term: "I'd like",
      translation: "eu queria, eu gostaria",
      note: "forma educada de pedir; I'd é I would",
    },
    { term: "please", translation: "por favor" },
  ],
  notebook: [
    {
      heading: "Pedido não é ordem",
      body: [
        "“Give me a coffee” está certo no dicionário e errado no balcão: soa como ordem. Em inglês o pedido normal é I'd like… ou Can I have…, sempre com please no fim.",
        "I'd like é a forma curta de I would like. Serve para comida, bebida, objeto e até para pedir com jeito no trabalho.",
      ],
      table: {
        columns: ["português", "pedido natural", "não use"],
        rows: [
          ["Eu queria um café", "I'd like a coffee, please.", "I want a coffee"],
          ["Pode me trazer o cardápio?", "Can I have the menu, please?", "Give me the menu"],
          ["Um sanduíche, por favor", "A sandwich, please.", "One sandwich you"],
        ],
      },
    },
    {
      heading: "a, an e a pergunta que vem de volta",
      body: [
        "Uma coisa no singular leva a: a coffee, a glass of water. Antes de som de vogal vira an: an apple, an orange juice.",
        "Quem atende pergunta “What would you like?” — o que você gostaria. A resposta começa por I'd like, não por “I want”.",
        "Would you like…? é o oferecimento: Would you like some bread? Sim é “Yes, please”; não é “No, thanks”.",
      ],
      examples: [
        { en: "I'd like a coffee, please.", pt: "Eu queria um café, por favor." },
        { en: "Can I have a glass of water, please?", pt: "Pode me trazer um copo de água, por favor?" },
        { en: "Would you like some cake?", pt: "Você quer um pedaço de bolo?" },
      ],
    },
    {
      heading: "O que entra depois do pedido",
      body: [
        "Tamanho e detalhe vêm antes da coisa: a small coffee, a large juice, a chicken sandwich.",
        "O contável e o incontável convivem: a coffee (uma xícara), a piece of cake (um pedaço), a glass of water (um copo). Sem a palavra de medida, o incontável fica sozinho: some water.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u4l1-a1",
      prompt: "___ I have a coffee, please?",
      options: ["Can", "Do", "Am"],
      answer: 0,
      explanation:
        "Can I have…? é o pedido padrão no balcão. Do entra em pergunta de rotina, não em pedido.",
    },
    {
      kind: "build",
      id: "u4l1-a2",
      prompt: "Monte o pedido: “Eu queria um sanduíche, por favor.”",
      bank: ["I'd", "like", "a", "sandwich", "please", "I", "want"],
      answer: ["I'd", "like", "a", "sandwich", "please"],
      hint: "I'd like + a + coisa + please",
      explanation:
        "I'd like é o pedido educado. “I want” existe, mas soa como exigência no balcão.",
    },
    {
      kind: "type",
      id: "u4l1-a3",
      prompt: "___ like a glass of water, please. (I would)",
      answer: ["i'd", "i would"],
      explanation:
        "I'd é a contração de I would. As duas formas estão certas; no balcão se ouve quase sempre I'd.",
    },
    {
      kind: "choice",
      id: "u4l1-a4",
      prompt: "Como se pede um café de forma educada?",
      options: [
        "A coffee, please.",
        "One coffee, please you.",
        "Please a coffee give.",
      ],
      answer: 0,
      explanation:
        "A coisa vem primeiro e please fecha: A coffee, please. Não precisa de verbo quando o pedido é só o item.",
    },
    {
      kind: "build",
      id: "u4l1-a5",
      prompt: "Monte: “Pode me trazer o cardápio, por favor?”",
      bank: ["Can", "I", "have", "the", "menu", "please", "do"],
      answer: ["Can", "I", "have", "the", "menu", "please"],
      explanation:
        "Can I have…? pede o objeto. O the aparece porque é o cardápio daquele lugar, não um qualquer.",
    },
    {
      kind: "type",
      id: "u4l1-a6",
      prompt: "Traduza para o inglês: “Pode me trazer um copo de água?”",
      answer: [
        "can i have a glass of water",
        "could i have a glass of water",
      ],
      explanation:
        "A medida vem antes do conteúdo: a glass of water. Sem o of, a frase não fecha.",
    },
    {
      kind: "choice",
      id: "u4l1-a7",
      prompt: "Qual pedido soa educado num café?",
      options: [
        "Give me a coffee.",
        "I'd like a coffee, please.",
        "I take a coffee now.",
      ],
      answer: 1,
      explanation:
        "I'd like + please é o padrão. Give me soa como ordem, e “I take” não se usa para pedir.",
    },
    {
      kind: "build",
      id: "u4l1-a8",
      prompt: "Monte: “Eu não quero açúcar.”",
      bank: ["I", "don't", "want", "sugar", "not", "do"],
      answer: ["I", "don't", "want", "sugar"],
      explanation:
        "Na negativa o don't já carrega o not: I don't want sugar. Dois “nãos” na mesma frase é erro comum.",
    },
    {
      kind: "dictation",
      id: "u4l1-a9",
      prompt: "Ouça e escreva o pedido inteiro.",
      audio: "I'd like a coffee and a piece of cake.",
      answer: [
        "i'd like a coffee and a piece of cake",
        "i would like a coffee and a piece of cake",
      ],
      hint: "são duas coisas ligadas por and",
      explanation:
        "O piece of cake é o pedaço: o bolo é incontável, então precisa da medida. A contração I'd vale igual a I would.",
    },
    {
      kind: "speak",
      id: "u4l1-a10",
      prompt: "Fale o pedido no microfone.",
      audio: "Can I have the menu, please?",
      hint: "junte can I como se fosse uma palavra só",
      explanation:
        "Se o navegador cortou o fim, repita só “the menu, please” e depois a frase inteira. O please é o que ele mais perde.",
    },
    {
      kind: "choice",
      id: "u4l1-a11",
      prompt: "___ you like some bread?",
      options: ["Would", "Do", "Are"],
      answer: 0,
      explanation:
        "Would you like…? é oferecer. Do you like…? pergunta se a pessoa gosta em geral — outra coisa.",
    },
    {
      kind: "type",
      id: "u4l1-a12",
      prompt: "Complete: “I'd like ___ apple, please.” (um)",
      answer: ["an"],
      explanation:
        "Apple começa com som de vogal, então an. É o som que manda, não a letra.",
    },
  ],
  task: {
    title: "Faça um pedido em voz alta",
    body:
      "Imagine um balcão. Fale em voz alta, sem ler: um pedido com I'd like, um com Can I have e uma resposta a “Would you like some cake?”. Depois repita os três mudando só o item — café, suco, sanduíche — para o molde sair sozinho.",
  },
};

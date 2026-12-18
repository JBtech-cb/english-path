import type { Lesson } from "@/lib/curriculum/types";

export const market: Lesson = {
  slug: "mercado",
  number: 1,
  title: "At the market",
  subtitle: "Comprar frutas, legumes e grãos sem ficar sem palavra",
  goal:
    "Pedir o que você quer, perguntar o preço, dizer quanto quer e pagar — do balcão ao troco.",
  minutes: 7,
  skills: ["vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "a kilo of", translation: "um quilo de" },
    { term: "half a kilo", translation: "meio quilo" },
    { term: "How much is it?", translation: "Quanto custa?" },
    { term: "fresh", translation: "fresco" },
    { term: "That's all.", translation: "É só isso." },
    { term: "by card", translation: "no cartão" },
    { term: "change", translation: "troco" },
  ],
  notebook: [
    {
      heading: "Pedir e perguntar o preço",
      body: [
        "No balcão, I'd like… é o jeito educado de pedir, e a quantidade vem antes de of: a kilo of tomatoes, half a kilo of bananas.",
        "Para o preço, use How much is it? (uma coisa) ou How much are they? (várias). How many é para contar coisas, não para dinheiro.",
      ],
      examples: [
        { en: "I'd like a kilo of tomatoes.", pt: "Eu quero um quilo de tomates." },
        { en: "How much is it?", pt: "Quanto custa?" },
      ],
    },
    {
      heading: "Fechar a compra",
      body: [
        "Quem atende pergunta Anything else? e você responde That's all, thank you. Depois ouve o preço e paga: by card ou in cash.",
        "Se precisar de troco, pergunte Can I have some change, please?",
      ],
      examples: [
        { en: "That's all, thank you.", pt: "É só isso, obrigado." },
        { en: "Can I pay by card?", pt: "Posso pagar no cartão?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "sv-mk-a1",
      prompt: "“___ I help you?” — “Yes, I'd like some apples.”",
      options: ["Can", "Do", "Are"],
      answer: 0,
      explanation:
        "Can I help you? é o jeito padrão de quem atende oferecer ajuda. Do e Are não combinam com help aqui.",
    },
    {
      kind: "build",
      id: "sv-mk-a2",
      prompt: "Monte: “Eu quero um quilo de tomates.”",
      bank: ["I'd", "like", "a", "kilo", "of", "tomatoes", "want"],
      answer: ["I'd", "like", "a", "kilo", "of", "tomatoes"],
      hint: "I'd like é o jeito educado de pedir",
      explanation:
        "I'd like a kilo of tomatoes. I'd like (I would like) é mais educado que I want, e a quantidade vem antes de of.",
    },
    {
      kind: "type",
      id: "sv-mk-a3",
      prompt: "Complete: “How ___ is it?” (quanto custa)",
      answer: ["much"],
      explanation:
        "How much is it? Much é para preço e para o que não se conta; how many pede plural contável.",
    },
    {
      kind: "context",
      id: "sv-mk-a4",
      prompt: "Responda: você quer meio quilo de bananas.",
      context: "Can I help you?",
      answer: [
        "i'd like half a kilo of bananas",
        "i would like half a kilo of bananas",
        "can i have half a kilo of bananas",
      ],
      explanation:
        "I'd like half a kilo of bananas. Half a kilo é meio quilo, e bananas fica no plural.",
    },
    {
      kind: "choice",
      id: "sv-mk-a5",
      prompt: "“___ you have apples?” — “Yes, we do.”",
      options: ["Do", "Are", "Is"],
      answer: 0,
      explanation:
        "Do you have…? é a pergunta com have no presente. A resposta curta também usa do.",
    },
    {
      kind: "build",
      id: "sv-mk-a6",
      prompt: "Monte: “Quanto custa isso?”",
      bank: ["How", "much", "is", "it", "many"],
      answer: ["How", "much", "is", "it"],
      hint: "preço pede much",
      explanation:
        "How much is it? Para preço use how much; how many é para contar coisas.",
    },
    {
      kind: "dictation",
      id: "sv-mk-a7",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "That's five dollars, please.",
      answer: ["that's five dollars please", "that is five dollars please"],
      hint: "that's = that is",
      explanation:
        "That's five dollars, please. O preço em dólar fica no plural: five dollars.",
    },
    {
      kind: "type",
      id: "sv-mk-a8",
      prompt: "Complete: “I'll pay ___ card.” (no cartão)",
      answer: ["by"],
      explanation:
        "I'll pay by card. By card é a forma fixa para o meio de pagamento.",
    },
    {
      kind: "choice",
      id: "sv-mk-a9",
      prompt: "“Anything else?” — “No, ___.”",
      options: ["that's all", "that's all it", "all is"],
      answer: 0,
      explanation:
        "That's all. É a resposta pronta para dizer que não quer mais nada.",
    },
    {
      kind: "speak",
      id: "sv-mk-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Do you have fresh bread?",
      hint: "fresh bread sai junto",
      explanation:
        "Se o microfone perdeu fresh, repita só “fresh bread” e depois a pergunta inteira.",
    },
    {
      kind: "transform",
      id: "sv-mk-a11",
      prompt: "Transforme a frase para a pergunta.",
      source: "I want two kilos of rice.",
      target: "question",
      answer: ["do you want two kilos of rice"],
      hint: "com want, a pergunta começa com do",
      explanation:
        "Do you want two kilos of rice? No presente simples, a pergunta com want começa com Do e o verbo fica na forma base.",
    },
    {
      kind: "order",
      id: "sv-mk-a12",
      prompt: "Coloque o diálogo em ordem: uma compra no mercado.",
      bank: [
        "That's three dollars, please.",
        "Yes, please. I'd like some oranges.",
        "Here you are.",
        "Can I help you?",
        "Anything else?",
        "No, that's all. Thank you.",
      ],
      answer: [
        "Can I help you?",
        "Yes, please. I'd like some oranges.",
        "Anything else?",
        "No, that's all. Thank you.",
        "That's three dollars, please.",
        "Here you are.",
      ],
      hint: "quem atende abre; o preço vem depois de você dizer que é só isso",
      explanation:
        "A conversa abre com Can I help you?, você pede, ouve Anything else?, responde That's all, e só então vem o preço e o pagamento.",
    },
  ],
  task: {
    title: "Sua lista de compras em voz alta",
    body:
      "Escolha três coisas que você compraria hoje no mercado e monte a lista em voz alta com I'd like…, dizendo a quantidade de cada uma. Depois faça o papel de quem atende: pergunte Can I help you?, Anything else? e diga o preço total em dólares.",
  },
};

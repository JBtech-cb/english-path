import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "Some bread, any milk",
  subtitle: "Quantidade: some, any, much e many",
  goal:
    "Falar de quantidade sem contar: usar some e any, escolher entre much e many, e medir o incontável com a bottle of, a piece of e a kilo of.",
  minutes: 13,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "some", translation: "um pouco de, alguns" },
    { term: "any", translation: "nenhum, algum (em negativa e pergunta)" },
    { term: "much", translation: "muito (incontável)" },
    { term: "many", translation: "muitos (contável)" },
    { term: "milk", translation: "leite" },
    { term: "bread", translation: "pão" },
    { term: "rice", translation: "arroz" },
    { term: "sugar", translation: "açúcar" },
    { term: "egg", translation: "ovo" },
    { term: "apple", translation: "maçã" },
    { term: "bottle", translation: "garrafa" },
    { term: "kilo", translation: "quilo" },
    { term: "fridge", translation: "geladeira" },
    { term: "a lot of", translation: "muito, muitos" },
  ],
  notebook: [
    {
      heading: "Contável e incontável",
      body: [
        "Ovo e maçã se contam: one egg, two apples. Leite, pão, arroz e açúcar não: você não diz “two milks”, diz two bottles of milk.",
        "O verbo segue a mesma lógica. Incontável é singular: There is some milk. Contável no plural: There are some eggs.",
      ],
      table: {
        columns: ["tipo", "exemplo", "verbo"],
        rows: [
          ["incontável", "some milk", "is"],
          ["contável plural", "some eggs", "are"],
          ["medida do incontável", "a bottle of water", "is"],
        ],
      },
    },
    {
      heading: "some ou any",
      body: [
        "Afirmativa usa some: There is some bread. Negativa e pergunta usam any: There isn't any bread. Is there any bread?",
        "Exceção que você vai ouvir: em oferecimento e pedido, a pergunta leva some. Would you like some coffee? Can I have some water?",
        "any também pode significar “qualquer”: Any coffee is fine.",
      ],
      examples: [
        { en: "There are some apples in the fridge.", pt: "Tem algumas maçãs na geladeira." },
        { en: "There isn't any milk.", pt: "Não tem leite." },
        { en: "Would you like some bread?", pt: "Você quer pão?" },
      ],
    },
    {
      heading: "much, many e a medida",
      body: [
        "much só com incontável: How much milk? many só com contável: How many eggs?",
        "Para dizer “muito” na afirmativa, o inglês prefere a lot of: There is a lot of sugar. much sozinho na afirmativa soa formal.",
        "O incontável ganha medida com of: a bottle of water, a glass of juice, a piece of cake, a kilo of rice.",
      ],
      table: {
        columns: ["pergunta", "resposta natural"],
        rows: [
          ["How much sugar do you want?", "A little, please."],
          ["How many eggs do we need?", "Six."],
          ["How much rice is there?", "A kilo."],
        ],
      },
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u4l2-a1",
      prompt: "There ___ some milk in the fridge.",
      options: ["is", "are", "be"],
      answer: 0,
      explanation:
        "Milk é incontável, então conta como singular: there is some milk.",
    },
    {
      kind: "type",
      id: "u4l2-a2",
      prompt: "There aren't ___ eggs in the fridge.",
      answer: ["any"],
      explanation:
        "Negativa pede any: there aren't any eggs. Some só sobrevive em oferecimento e pedido.",
    },
    {
      kind: "build",
      id: "u4l2-a3",
      prompt: "Monte: “Eu preciso de um pouco de leite.”",
      bank: ["I", "need", "some", "milk", "any", "of"],
      answer: ["I", "need", "some", "milk"],
      hint: "some + incontável, sem of",
      explanation:
        "Some já é “um pouco de”, então o of não entra: some milk. O of aparece só com medida: a bottle of milk.",
    },
    {
      kind: "choice",
      id: "u4l2-a4",
      prompt: "How ___ milk do you need?",
      options: ["many", "much", "some"],
      answer: 1,
      explanation:
        "Milk é incontável e pede much: How much milk…? Many só com o que se conta.",
    },
    {
      kind: "choice",
      id: "u4l2-a5",
      prompt: "How ___ eggs do we have?",
      options: ["much", "many", "any"],
      answer: 1,
      explanation:
        "Eggs se conta: many. A regra é o substantivo, não o tamanho da quantidade.",
    },
    {
      kind: "type",
      id: "u4l2-a6",
      prompt: "There ___ some apples on the table.",
      answer: ["are"],
      explanation:
        "Apples é plural: there are. Se fosse some milk, seria there is.",
    },
    {
      kind: "build",
      id: "u4l2-a7",
      prompt: "Monte: “Tem muito açúcar no café.”",
      bank: ["There", "is", "a lot of", "sugar", "in", "the", "coffee", "are"],
      answer: ["There", "is", "a lot of", "sugar", "in", "the", "coffee"],
      hint: "incontável: is + a lot of",
      explanation:
        "Sugar é incontável: is. Na afirmativa, “muito” é a lot of; much fica para pergunta e negativa.",
    },
    {
      kind: "type",
      id: "u4l2-a8",
      prompt: "Traduza para o inglês: “Não tem leite.”",
      answer: [
        "there isn't any milk",
        "there is not any milk",
        "there isn't milk",
        "there is no milk",
      ],
      explanation:
        "Uma frase, incontável: there isn't any milk. Também vale there is no milk; o que não vale é “there aren't”.",
    },
    {
      kind: "dictation",
      id: "u4l2-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "We need some bread and two bottles of water.",
      answer: [
        "we need some bread and two bottles of water",
      ],
      hint: "duas medidas com of no fim",
      explanation:
        "Bread é incontável e fica com some. Water ganha a medida no plural: two bottles of water.",
    },
    {
      kind: "speak",
      id: "u4l2-a10",
      prompt: "Fale a frase no microfone.",
      audio: "There are some apples on the table.",
      hint: "there are soa como uma palavra só",
      explanation:
        "Se a transcrição trocou some por “sam”, está tudo bem: a comparação aceita uma parte das palavras. O plural apples é o que importa.",
    },
    {
      kind: "choice",
      id: "u4l2-a11",
      prompt: "___ I have some water, please?",
      options: ["Can", "Do", "Am"],
      answer: 0,
      explanation:
        "Pedido leva can e, por ser pedido, usa some: Can I have some water?",
    },
    {
      kind: "type",
      id: "u4l2-a12",
      prompt: "Complete: “Can I have ___ piece of cake?” (um)",
      answer: ["a"],
      explanation:
        "Piece é contável e começa com som de consoante: a piece of cake.",
    },
  ],
  task: {
    title: "Abra a geladeira e fale",
    body:
      "Olhe a sua geladeira ou a despensa e diga em voz alta oito frases: quatro com some (There is some…, There are some…) e quatro com any na negativa (There isn't any…). Depois diga três medidas: a bottle of, a piece of, a kilo of.",
  },
};

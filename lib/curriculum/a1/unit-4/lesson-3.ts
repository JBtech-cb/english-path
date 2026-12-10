import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "How much is it?",
  subtitle: "Preço, pagamento e compra no mercado",
  goal:
    "Perguntar o preço de uma coisa ou de várias, entender a resposta em dólar e dizer como vai pagar.",
  minutes: 13,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "how much", translation: "quanto (preço, incontável)" },
    { term: "price", translation: "preço" },
    { term: "dollar", translation: "dólar" },
    { term: "cheap", translation: "barato" },
    { term: "expensive", translation: "caro" },
    { term: "to buy", translation: "comprar" },
    { term: "to pay", translation: "pagar" },
    { term: "card", translation: "cartão" },
    { term: "cash", translation: "dinheiro em espécie" },
    { term: "this", translation: "este, esta" },
    { term: "these", translation: "estes, estas" },
    { term: "bill", translation: "conta (do restaurante)" },
  ],
  notebook: [
    {
      heading: "O preço também tem singular e plural",
      body: [
        "Uma coisa: How much is it? / How much is this T-shirt? Várias: How much are these shoes?",
        "A resposta segue o mesmo verbo: It's five dollars. They're twenty dollars. Não existe “It are”.",
        "How much também pergunta quantidade de incontável (How much sugar?), por isso não confunda com How many, que conta coisas.",
      ],
      table: {
        columns: ["o que você aponta", "pergunta", "resposta"],
        rows: [
          ["um item", "How much is this?", "It's three dollars."],
          ["vários itens", "How much are these?", "They're ten dollars."],
          ["a conta", "Can I have the bill?", "Sure, here it is."],
        ],
      },
    },
    {
      heading: "this, these e o plural perto de você",
      body: [
        "this é uma coisa perto: this apple. these são várias perto: these apples.",
        "Longe vira that e those: that bag, those bags. No mercado, almost tudo o que você pega é this ou these.",
      ],
      examples: [
        { en: "How much is this bottle of water?", pt: "Quanto custa esta garrafa de água?" },
        { en: "How much are these apples?", pt: "Quanto custam estas maçãs?" },
        { en: "These tomatoes are very cheap.", pt: "Estes tomates são muito baratos." },
      ],
    },
    {
      heading: "Como pagar",
      body: [
        "By card é no cartão; in cash é em dinheiro. O verbo é pay: Can I pay by card?",
        "Se o lugar só aceita dinheiro, você vai ouvir “cash only”. A pergunta de volta é simples: “Card or cash?”",
      ],
      examples: [
        { en: "Can I pay by card?", pt: "Posso pagar no cartão?" },
        { en: "Sorry, it's cash only.", pt: "Desculpe, só em dinheiro." },
        { en: "I'd like to buy this, please.", pt: "Eu queria comprar isto, por favor." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u4l3-a1",
      prompt: "___ is this sandwich?",
      options: ["How much", "How many", "What price"],
      answer: 0,
      explanation:
        "Preço de uma coisa é How much is…? How many conta itens, e “What price” não é a pergunta usada.",
    },
    {
      kind: "type",
      id: "u4l3-a2",
      prompt: "“How much ___ these apples?” (verbo)",
      answer: ["are"],
      explanation:
        "Apples é plural: How much are these apples? O verbo acompanha o que você aponta.",
    },
    {
      kind: "build",
      id: "u4l3-a3",
      prompt: "Monte: “Quanto custa esta camiseta?”",
      bank: ["How", "much", "is", "this", "T-shirt", "are"],
      answer: ["How", "much", "is", "this", "T-shirt"],
      explanation:
        "Uma camiseta só: is e this. Com várias, a mesma frase troca para are e these.",
    },
    {
      kind: "choice",
      id: "u4l3-a4",
      prompt: "“It's five ___.”",
      options: ["dollars", "dollar", "dollares"],
      answer: 0,
      explanation:
        "Depois de cinco, o substantivo vai ao plural: five dollars. Dollar só com one.",
    },
    {
      kind: "type",
      id: "u4l3-a5",
      prompt: "Traduza para o inglês: “É muito caro.”",
      answer: ["it's very expensive", "it is very expensive"],
      explanation:
        "Para falar do preço, o sujeito é it: it's very expensive. Caro é expensive; cheap é barato.",
    },
    {
      kind: "build",
      id: "u4l3-a6",
      prompt: "Monte: “Eu quero pagar com cartão.”",
      bank: ["I", "want", "to", "pay", "by", "card", "in"],
      answer: ["I", "want", "to", "pay", "by", "card"],
      hint: "no cartão é by card",
      explanation:
        "Pay pede o to antes do verbo: want to pay. E o meio de pagamento é by card, não in card.",
    },
    {
      kind: "choice",
      id: "u4l3-a7",
      prompt: "“Can I pay by card?” — “Sorry, ___ cash only.”",
      options: ["it's", "there is", "it are"],
      answer: 0,
      explanation:
        "O lugar é tratado como it: it's cash only. There is entraria se você dissesse “there is a cash machine”.",
    },
    {
      kind: "type",
      id: "u4l3-a8",
      prompt: "Complete: “___ apples are very good.” (estas)",
      answer: ["these"],
      explanation:
        "Várias maçãs perto de você: these. This é só uma.",
    },
    {
      kind: "dictation",
      id: "u4l3-a9",
      prompt: "Ouça e escreva a pergunta inteira.",
      audio: "How much is this bottle of water?",
      answer: ["how much is this bottle of water"],
      hint: "é uma garrafa só, então o verbo é is",
      explanation:
        "A medida bottle é o sujeito, no singular: is. Se fossem duas, seria “How much are these two bottles of water?”",
    },
    {
      kind: "speak",
      id: "u4l3-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Can I pay by card, please?",
      hint: "pay by soa como “peibai”",
      explanation:
        "Se o navegador entendeu “card” como “cart”, a contagem de palavras ainda passa. O bye/by é o que mais se perde: repita devagar.",
    },
    {
      kind: "choice",
      id: "u4l3-a11",
      prompt: "Qual pergunta está certa para várias coisas?",
      options: [
        "How much is these shoes?",
        "How much are these shoes?",
        "How many are these shoes?",
      ],
      answer: 1,
      explanation:
        "Shoes é plural: How much are these shoes? How many perguntaria a quantidade de pares, não o preço.",
    },
    {
      kind: "type",
      id: "u4l3-a12",
      prompt: "Traduza para o inglês: “Duas garrafas de água, por favor.”",
      answer: ["two bottles of water please"],
      explanation:
        "O plural vai na medida, não no conteúdo: two bottles of water. Water fica no singular.",
    },
  ],
  task: {
    title: "Compre alguma coisa em voz alta",
    body:
      "Escolha três objetos da sua casa e faça a compra inteira em voz alta: a pergunta do preço, a resposta com um valor inventado e como você vai pagar. Faça uma vez no singular (How much is this…?) e uma no plural (How much are these…?).",
  },
};

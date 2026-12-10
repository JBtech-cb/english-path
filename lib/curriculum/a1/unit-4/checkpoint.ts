import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — Food and shopping",
  subtitle: "Um almoço inteiro, do pedido à conta",
  goal:
    "Pedir uma refeição, falar de quantidade e pagar, do começo ao fim da situação, sem parar para pensar na regra.",
  minutes: 9,
  skills: ["gramatica", "escuta", "fala", "leitura"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 4 ensinou: I'd like e Can I have, a e an, some e any, much e many, as medidas com of e as perguntas de preço com is e are.",
        "Não é prova de gramática. É uma situação: você entra, pede, responde à pergunta de quem atende e fecha a conta.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou o pedido? Lição 1. Errou some, any, much ou many? Lição 2. Errou o preço ou o pagamento? Lição 3.",
        "Nas atividades de ouvir e falar, toque no alto-falante antes de responder. O ouvido reconhece o pedido pronto mais rápido que a regra.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "cp4-a1",
      prompt: "“What would you like?” — “___ a chicken sandwich.”",
      options: ["I'd like", "I like", "I am like"],
      answer: 0,
      explanation:
        "Pedido com I'd like. “I like” fala de preferência, não do que você quer agora.",
    },
    {
      kind: "type",
      id: "cp4-a2",
      prompt: "There ___ any milk in the fridge. (negativa, uma palavra)",
      answer: ["isn't", "is not"],
      explanation:
        "Milk é incontável: there isn't any milk. Aren't só com plural.",
    },
    {
      kind: "build",
      id: "cp4-a3",
      prompt: "Monte: “Tem algumas maçãs na mesa.”",
      bank: ["There", "are", "some", "apples", "on", "the", "table", "is"],
      answer: ["There", "are", "some", "apples", "on", "the", "table"],
      explanation:
        "Apples é plural: are. E some fica porque a frase é afirmativa.",
    },
    {
      kind: "choice",
      id: "cp4-a4",
      prompt: "How ___ sugar do you take?",
      options: ["much", "many", "some"],
      answer: 0,
      explanation:
        "Sugar é incontável: how much. Many pediria um substantivo que se conta.",
    },
    {
      kind: "type",
      id: "cp4-a5",
      prompt: "“How much is the coffee?” — “___ two dollars.” (É)",
      answer: ["it's", "it is"],
      explanation:
        "O preço de uma coisa começa por it's: It's two dollars. Não use “is” sozinho nem “there is”.",
    },
    {
      kind: "build",
      id: "cp4-a6",
      prompt: "Monte: “Pode me trazer o cardápio, por favor?”",
      bank: ["Can", "I", "have", "the", "menu", "please", "do"],
      answer: ["Can", "I", "have", "the", "menu", "please"],
      explanation:
        "Can I have…? com o the porque é o cardápio daquele lugar. Please fecha o pedido.",
    },
    {
      kind: "choice",
      id: "cp4-a7",
      prompt: "Você terminou de comer. Como pede a conta?",
      options: [
        "Can I have the bill, please?",
        "Can I have the menu, please?",
        "Can I pay the bill now you?",
      ],
      answer: 0,
      explanation:
        "A conta é the bill: Can I have the bill, please? Menu é o cardápio, e a terceira frase não tem estrutura.",
    },
    {
      kind: "type",
      id: "cp4-a8",
      prompt: "Traduza para o inglês: “Eu não quero carne.”",
      answer: ["i don't want meat", "i do not want meat"],
      explanation:
        "Negativa com don't: I don't want meat. Meat é incontável, então fica sozinho, sem a.",
    },
    {
      kind: "dictation",
      id: "cp4-a9",
      prompt: "Ouça e escreva o pedido.",
      audio: "Can I have two coffees and a glass of water, please?",
      answer: [
        "can i have two coffees and a glass of water please",
      ],
      hint: "são dois pedidos ligados por and",
      explanation:
        "Coffee aqui é “uma xícara”, então aceita plural: two coffees. Water continua incontável e ganha a medida: a glass of water.",
    },
    {
      kind: "speak",
      id: "cp4-a10",
      prompt: "Fale o pedido no microfone.",
      audio: "I'd like some bread, please.",
      hint: "I'd soa como “aid”",
      explanation:
        "Se a transcrição escreveu “I would like”, está certo. Se perdeu o some, repita a frase inteira mais devagar.",
    },
    {
      kind: "choice",
      id: "cp4-a11",
      prompt: "___ there any eggs in the fridge?",
      options: ["Are", "Is", "Do"],
      answer: 0,
      explanation:
        "Eggs é plural e a pergunta é com there: Are there any eggs? Do não entra nessa pergunta.",
    },
    {
      kind: "type",
      id: "cp4-a12",
      prompt: "Complete: “I'd like ___ orange juice.” (um)",
      answer: ["an"],
      explanation:
        "Orange começa com som de vogal: an orange juice. O som decide, não a letra.",
    },
  ],
  task: {
    title: "Um almoço inteiro em voz alta",
    body:
      "Faça a situação completa falando sozinho, em quatro falas: o pedido, a resposta a “Would you like something to drink?”, a pergunta do preço e o pedido da conta. Grave quarenta segundos e ouça procurando uma coisa só: o pedido saiu com I'd like ou Can I have?",
  },
};

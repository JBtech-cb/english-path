import type { Lesson } from "@/lib/curriculum/types";

export const bank: Lesson = {
  slug: "banco",
  number: 3,
  title: "At the bank",
  subtitle: "Abrir conta, trocar dinheiro e resolver o que precisa no caixa",
  goal:
    "Dizer o que você quer, mostrar o documento, preencher o formulário e perguntar a taxa — sem depender de tradutor.",
  minutes: 7,
  skills: ["vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "account", translation: "conta" },
    { term: "withdraw", translation: "sacar" },
    { term: "exchange rate", translation: "taxa de câmbio" },
    { term: "transfer", translation: "transferir" },
    { term: "sign", translation: "assinar" },
    { term: "fill in", translation: "preencher" },
    { term: "ID", translation: "documento com foto" },
    { term: "fee", translation: "tarifa" },
  ],
  notebook: [
    {
      heading: "Dizer o que você quer",
      body: [
        "I'd like to… abre quase tudo no banco: open an account, withdraw some money, exchange dollars, transfer money.",
        "Depois de to, o verbo fica na forma base: I'd like to open, I'd like to withdraw, I'd like to transfer.",
      ],
      examples: [
        { en: "I'd like to open an account.", pt: "Eu gostaria de abrir uma conta." },
        { en: "I'd like to withdraw some money.", pt: "Eu gostaria de sacar dinheiro." },
      ],
    },
    {
      heading: "No caixa",
      body: [
        "O atendente pede o documento com Can I see your ID? e o formulário com Please fill in this form. Você entrega com Here it is e assina com Please sign here.",
        "Para a taxa de câmbio: What's the exchange rate today? Para o caixa eletrônico: Is there a cash machine near here?",
      ],
      examples: [
        { en: "Can I see your ID?", pt: "Posso ver seu documento?" },
        { en: "What's the exchange rate today?", pt: "Qual é a taxa de câmbio hoje?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "sv-bk-a1",
      prompt: "I'd like to ___ some money.",
      options: ["withdraw", "withdrew", "withdrawing"],
      answer: 0,
      explanation:
        "I'd like to withdraw some money. Depois de to, o verbo fica na forma base.",
    },
    {
      kind: "build",
      id: "sv-bk-a2",
      prompt: "Monte: “Eu quero abrir uma conta.”",
      bank: ["I'd", "like", "to", "open", "an", "account", "make"],
      answer: ["I'd", "like", "to", "open", "an", "account"],
      hint: "open an account",
      explanation:
        "I'd like to open an account. Open an account é abrir uma conta; account começa com som de vogal, então an.",
    },
    {
      kind: "type",
      id: "sv-bk-a3",
      prompt: "Complete: “What's the exchange ___ today?” (taxa de câmbio)",
      answer: ["rate"],
      explanation:
        "What's the exchange rate today? Exchange rate é a taxa de câmbio.",
    },
    {
      kind: "context",
      id: "sv-bk-a4",
      prompt: "Responda: você quer trocar dinheiro.",
      context: "Good morning. What can I do for you?",
      answer: [
        "i'd like to exchange some money",
        "i would like to exchange some money",
        "i want to exchange some money",
      ],
      explanation:
        "I'd like to exchange some money. Exchange é trocar moeda; some money porque money não conta.",
    },
    {
      kind: "choice",
      id: "sv-bk-a5",
      prompt: "Can I pay ___ card here?",
      options: ["by", "in", "on"],
      answer: 0,
      explanation:
        "Can I pay by card here? By card é a forma fixa para o meio de pagamento.",
    },
    {
      kind: "build",
      id: "sv-bk-a6",
      prompt: "Monte: “Qual é o número da minha conta?”",
      bank: ["What's", "my", "account", "number", "is"],
      answer: ["What's", "my", "account", "number"],
      hint: "What's já tem o is",
      explanation:
        "What's my account number? What's = what is, então o is não aparece de novo.",
    },
    {
      kind: "dictation",
      id: "sv-bk-a7",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Please sign here and show me your ID.",
      answer: ["please sign here and show me your id"],
      hint: "ID = documento",
      explanation:
        "Please sign here and show me your ID. Sign here é assinar aqui; ID é o documento com foto.",
    },
    {
      kind: "type",
      id: "sv-bk-a8",
      prompt: "Complete: “I need to ___ money to my sister.” (transferir)",
      answer: ["transfer", "send"],
      explanation:
        "I need to transfer money to my sister. Transfer (ou send) money to someone: o dinheiro vai para a pessoa com to.",
    },
    {
      kind: "choice",
      id: "sv-bk-a9",
      prompt:
        "“Is there a cash machine near here?” — “Yes, there ___ one next to the bank.”",
      options: ["is", "are", "have"],
      answer: 0,
      explanation:
        "Yes, there is one. One é singular, então there is.",
    },
    {
      kind: "speak",
      id: "sv-bk-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I'd like to open an account.",
      hint: "open an account sai junto",
      explanation:
        "Se o microfone perdeu account, repita só “an account” e depois a frase inteira.",
    },
    {
      kind: "transform",
      id: "sv-bk-a11",
      prompt: "Transforme a frase para a pergunta.",
      source: "I want to change dollars.",
      target: "question",
      answer: ["do you want to change dollars"],
      hint: "com want, a pergunta começa com do",
      explanation:
        "Do you want to change dollars? A pergunta com want começa com Do e o verbo fica na forma base.",
    },
    {
      kind: "order",
      id: "sv-bk-a12",
      prompt: "Coloque o diálogo em ordem: abrir uma conta no banco.",
      bank: [
        "Good morning. How can I help you?",
        "I'd like to open a bank account.",
        "Sure. Can I see your ID?",
        "Here it is.",
        "Please fill in this form.",
        "Thank you.",
      ],
      answer: [
        "Good morning. How can I help you?",
        "I'd like to open a bank account.",
        "Sure. Can I see your ID?",
        "Here it is.",
        "Please fill in this form.",
        "Thank you.",
      ],
      hint: "a saudação abre; o formulário vem depois do documento",
      explanation:
        "A conversa abre com a saudação, você diz o que quer, mostra o documento e recebe o formulário para preencher.",
    },
  ],
  task: {
    title: "Seu pedido no caixa",
    body:
      "Diga em voz alta três pedidos que você faria no banco usando I'd like to…: abrir uma conta, sacar dinheiro e trocar dólares. Depois responda às perguntas do atendente: Can I see your ID? e Please fill in this form.",
  },
};

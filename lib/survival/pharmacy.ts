import type { Lesson } from "@/lib/curriculum/types";

export const pharmacy: Lesson = {
  slug: "farmacia",
  number: 2,
  title: "At the pharmacy",
  subtitle: "Dizer o que você sente e entender como tomar o remédio",
  goal:
    "Explicar o sintoma, pedir algo para ele, entender a receita e perguntar de quanto em quanto tempo tomar.",
  minutes: 7,
  skills: ["vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "headache", translation: "dor de cabeça" },
    { term: "cough", translation: "tosse" },
    { term: "sore throat", translation: "dor de garganta" },
    { term: "medicine", translation: "remédio" },
    { term: "prescription", translation: "receita médica" },
    { term: "twice a day", translation: "duas vezes ao dia" },
    { term: "syrup", translation: "xarope" },
    { term: "fever", translation: "febre" },
  ],
  notebook: [
    {
      heading: "Dizer o que você sente",
      body: [
        "Sintomas usam have, não be: I have a headache, I have a fever, I have a sore throat. Para tosse, a cough.",
        "Para pedir algo, use I need something for… na afirmativa e Do you have anything for…? na pergunta.",
      ],
      examples: [
        { en: "I have a headache.", pt: "Estou com dor de cabeça." },
        { en: "Do you have anything for a cold?", pt: "Você tem algo para resfriado?" },
      ],
    },
    {
      heading: "Entender como tomar",
      body: [
        "A frequência vem com twice a day (duas vezes ao dia), three times a day (três vezes ao dia) e after meals (depois das refeições).",
        "Para perguntar a frequência: How often should I take it? Para dar conselho: You should drink warm water.",
      ],
      examples: [
        { en: "Take this twice a day after meals.", pt: "Tome isto duas vezes ao dia depois das refeições." },
        { en: "How often should I take it?", pt: "De quanto em quanto tempo devo tomar?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "sv-ph-a1",
      prompt: "I ___ a headache.",
      options: ["have", "am", "is"],
      answer: 0,
      explanation:
        "I have a headache. Dor, febre e tosse usam have, não be.",
    },
    {
      kind: "build",
      id: "sv-ph-a2",
      prompt: "Monte: “Eu preciso de um remédio para dor de cabeça.”",
      bank: ["I", "need", "some", "medicine", "for", "a", "headache", "take"],
      answer: ["I", "need", "some", "medicine", "for", "a", "headache"],
      hint: "medicine não conta: some medicine",
      explanation:
        "I need some medicine for a headache. Medicine é incontável, então some medicine; for diz para que serve.",
    },
    {
      kind: "type",
      id: "sv-ph-a3",
      prompt: "Complete: “Do you have ___ for a cold?” (alguma coisa)",
      answer: ["anything"],
      explanation:
        "Do you have anything for a cold? Anything é o que se usa em pergunta para “alguma coisa”.",
    },
    {
      kind: "context",
      id: "sv-ph-a4",
      prompt: "Responda: você precisa de algo para tosse.",
      context: "How can I help you?",
      answer: [
        "i need something for a cough",
        "i need something for my cough",
      ],
      explanation:
        "I need something for a cough. Something é para afirmativa; anything fica para pergunta e negativa.",
    },
    {
      kind: "choice",
      id: "sv-ph-a5",
      prompt: "Take one tablet twice ___ day.",
      options: ["a", "the", "per"],
      answer: 0,
      explanation:
        "Twice a day. A forma fixa é twice a day, three times a day — sem artigo the.",
    },
    {
      kind: "build",
      id: "sv-ph-a6",
      prompt: "Monte: “Este remédio é seguro para crianças?”",
      bank: ["Is", "this", "medicine", "safe", "for", "children", "are"],
      answer: ["Is", "this", "medicine", "safe", "for", "children"],
      hint: "this + singular pede is",
      explanation:
        "Is this medicine safe for children? This medicine é singular, então is; children é o plural de child.",
    },
    {
      kind: "dictation",
      id: "sv-ph-a7",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Take this twice a day after meals.",
      answer: ["take this twice a day after meals"],
      hint: "twice a day = duas vezes ao dia",
      explanation:
        "Take this twice a day after meals. Twice a day é duas vezes ao dia; after meals, depois das refeições.",
    },
    {
      kind: "type",
      id: "sv-ph-a8",
      prompt: "Complete: “How ___ should I take it?” (com que frequência)",
      answer: ["often"],
      explanation:
        "How often should I take it? How often pergunta a frequência.",
    },
    {
      kind: "choice",
      id: "sv-ph-a9",
      prompt: "“I have a sore throat.” — “You ___ drink warm water.”",
      options: ["should", "are", "do"],
      answer: 0,
      explanation:
        "You should drink warm water. Should dá o conselho: você deveria.",
    },
    {
      kind: "speak",
      id: "sv-ph-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I need something for a cough.",
      hint: "something for a cough sai junto",
      explanation:
        "Se o microfone perdeu cough, repita só “a cough” e depois a frase inteira.",
    },
    {
      kind: "transform",
      id: "sv-ph-a11",
      prompt: "Transforme a frase para a negativa.",
      source: "I have a fever.",
      target: "negative",
      answer: ["i don't have a fever", "i do not have a fever"],
      hint: "com have, a negativa pede don't",
      explanation:
        "I don't have a fever. No presente simples, a negativa de have é don't have (ou do not have).",
    },
    {
      kind: "order",
      id: "sv-ph-a12",
      prompt: "Coloque o diálogo em ordem: uma visita à farmácia.",
      bank: [
        "Good morning. How can I help you?",
        "I need something for a cough.",
        "Do you have a prescription?",
        "No, I don't.",
        "Take this syrup twice a day.",
        "Thank you. How much is it?",
      ],
      answer: [
        "Good morning. How can I help you?",
        "I need something for a cough.",
        "Do you have a prescription?",
        "No, I don't.",
        "Take this syrup twice a day.",
        "Thank you. How much is it?",
      ],
      hint: "a saudação abre; a pergunta da receita vem antes do não",
      explanation:
        "A conversa abre com a saudação, você diz o que precisa, responde que não tem receita, recebe a orientação e pergunta o preço.",
    },
  ],
  task: {
    title: "Seu sintoma em três frases",
    body:
      "Pense em um sintoma que você já teve e diga em voz alta: o que você tinha (I had…), o que precisava (I needed something for…) e como tomou (I took it twice a day). Depois repita a frase do remédio como se estivesse explicando para outra pessoa.",
  },
};

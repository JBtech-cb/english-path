import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "I wake up at six",
  subtitle: "Seu dia em blocos de frase, com o presente simples",
  goal:
    "Contar a rotina em frases curtas com I, you, we e they, ligando cada verbo ao horário.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "fala"],
  newWords: [
    { term: "wake up", translation: "acordar" },
    { term: "get up", translation: "levantar da cama" },
    { term: "have breakfast", translation: "tomar café da manhã" },
    { term: "have lunch", translation: "almoçar" },
    { term: "go to work", translation: "ir trabalhar" },
    { term: "get home", translation: "chegar em casa" },
    { term: "go to bed", translation: "ir dormir" },
    { term: "early", translation: "cedo" },
    { term: "late", translation: "tarde, atrasado" },
    { term: "every day", translation: "todos os dias" },
    { term: "usually", translation: "normalmente" },
    { term: "sometimes", translation: "às vezes" },
  ],
  notebook: [
    {
      heading: "O presente simples é o verbo sem mudança",
      body: [
        "Com I, you, we e they, o verbo fica na forma base: I work, you work, we work, they work. Nada de terminação, nada de verbo auxiliar.",
        "Quem muda é he, she e it — e essa mudança é a lição 2. Aqui o foco é a rotina sair inteira, com sujeito e horário.",
      ],
      examples: [
        { en: "I wake up at six.", pt: "Eu acordo às seis." },
        { en: "We have lunch at noon.", pt: "Nós almoçamos ao meio-dia." },
        { en: "They go to bed late.", pt: "Eles dormem tarde." },
      ],
    },
    {
      heading: "Rotina em blocos prontos",
      body: [
        "Ninguém fala “I wake, then I eat, then I go” no dia a dia. O inglês usa blocos: wake up, have breakfast, go to work, get home, go to bed.",
        "Aprender o bloco inteiro é o que faz a frase sair sem tradução mental. Troque só o horário no fim: “I wake up at five”, “I wake up at seven”.",
      ],
      table: {
        columns: ["hora", "bloco", "exemplo"],
        rows: [
          ["manhã", "wake up / get up", "I wake up at six."],
          ["café", "have breakfast", "I have breakfast at seven."],
          ["trabalho", "go to work", "I go to work at eight."],
          ["noite", "get home / go to bed", "I go to bed at eleven."],
        ],
      },
    },
    {
      heading: "Frequência: every day, usually, sometimes",
      body: [
        "Essas palavras vêm antes do verbo principal: I usually go to work by bus, não “I go usually”.",
        "Every day fica no fim da frase: I have breakfast at home every day.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u2l1-a1",
      prompt: "I ___ up at six every day.",
      options: ["wake", "wakes", "waking"],
      answer: 0,
      hint: "com I, o verbo fica na forma base",
      explanation:
        "Com I, o presente simples é a forma base: I wake up. O s de wakes é só para he, she e it.",
    },
    {
      kind: "build",
      id: "u2l1-a2",
      prompt: "Monte a frase: “Eu tomo café da manhã às sete.”",
      bank: ["I", "have", "breakfast", "at", "seven", "has", "is"],
      answer: ["I", "have", "breakfast", "at", "seven"],
      explanation:
        "O bloco é have breakfast, e o horário entra com at: I have breakfast at seven.",
    },
    {
      kind: "type",
      id: "u2l1-a3",
      prompt: "Traduza para o inglês: “Eu acordo às seis.”",
      answer: ["i wake up at six"],
      hint: "acordar = wake up",
      explanation:
        "A rotina usa o bloco wake up e o horário com at: I wake up at six.",
    },
    {
      kind: "choice",
      id: "u2l1-a4",
      prompt: "We ___ to work by bus.",
      options: ["go", "goes", "going"],
      answer: 0,
      explanation:
        "We é plural, então o verbo fica na forma base: We go to work by bus.",
    },
    {
      kind: "type",
      id: "u2l1-a5",
      prompt: "They ___ home at six. (chegar em casa)",
      answer: ["get"],
      hint: "chegar em casa = get home",
      explanation:
        "Chegar em casa é get home, e com they o verbo fica na base: They get home at six.",
    },
    {
      kind: "build",
      id: "u2l1-a6",
      prompt: "Monte a frase: “Eu normalmente vou dormir às onze.”",
      bank: ["I", "usually", "go", "to", "bed", "at", "eleven", "goes"],
      answer: ["I", "usually", "go", "to", "bed", "at", "eleven"],
      hint: "usually vem antes do verbo",
      explanation:
        "A frequência vem antes do verbo, e o horário no fim: I usually go to bed at eleven.",
    },
    {
      kind: "type",
      id: "u2l1-a7",
      prompt: "I ___ breakfast at seven.",
      answer: ["have"],
      hint: "verbo do café da manhã",
      explanation:
        "O café da manhã é have breakfast, nunca “do breakfast”. Com I, fica have.",
    },
    {
      kind: "choice",
      id: "u2l1-a8",
      prompt: "___ wake up early.",
      options: ["I", "He", "She"],
      answer: 0,
      explanation:
        "Nesta lição o verbo está na forma base, então só I combina. He e She pediriam wakes (lição 2).",
    },
    {
      kind: "build",
      id: "u2l1-a9",
      prompt: "Monte a frase: “Nós vamos trabalhar de ônibus.”",
      bank: ["We", "go", "to", "work", "by", "bus", "goes"],
      answer: ["We", "go", "to", "work", "by", "bus"],
      explanation:
        "Meio de transporte usa by: by bus, by car, by train. O verbo com we fica na base.",
    },
    {
      kind: "type",
      id: "u2l1-a10",
      prompt: "Traduza para o inglês: “Eu vou dormir às onze.”",
      answer: ["i go to bed at eleven"],
      explanation:
        "O bloco é go to bed, e o horário entra com at: I go to bed at eleven.",
    },
    {
      kind: "choice",
      id: "u2l1-a11",
      prompt: "O que “every day” quer dizer?",
      options: ["todos os dias", "todo dia de manhã", "um dia"],
      answer: 0,
      explanation:
        "Every day é a rotina inteira, todos os dias. “Um dia” seria one day.",
    },
    {
      kind: "type",
      id: "u2l1-a12",
      prompt: "I get ___ at six in the evening.",
      answer: ["home"],
      hint: "chegar em casa",
      explanation:
        "Get home é chegar em casa. In the evening deixa claro que é o fim do dia.",
    },
  ],
  task: {
    title: "Diga seu dia em cinco frases",
    body:
      "Fale em voz alta cinco frases da sua rotina real, com horário: “I wake up at ___. I have breakfast at ___. I go to work at ___.” Se faltar palavra, use o bloco da tabela — não traduza palavra por palavra.",
  },
};

import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "She works from home",
  subtitle: "he, she, it: o s do verbo e o do/does da pergunta",
  goal:
    "Falar de outra pessoa no presente simples, negar com doesn't e perguntar com do e does.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta"],
  newWords: [
    { term: "work", translation: "trabalhar" },
    { term: "study", translation: "estudar" },
    { term: "start", translation: "começar" },
    { term: "finish", translation: "terminar, acabar" },
    { term: "answer", translation: "responder" },
    { term: "email", translation: "e-mail" },
    { term: "meeting", translation: "reunião" },
    { term: "from home", translation: "de casa" },
    { term: "every morning", translation: "toda manhã" },
    { term: "always", translation: "sempre" },
  ],
  notebook: [
    {
      heading: "he, she, it levam s",
      body: [
        "No presente simples, o verbo ganha s com he, she e it: works, starts, finishes. Com I, you, we e they ele fica na forma base.",
        "Depois de ch, sh, s, x e o entra es: watches, goes. E consoante + y troca o y por ies: studies.",
        "Uma armadilha: o s é da terceira pessoa, não do plural. “My brother works” está certo; “my brothers work” também — o sujeito decide.",
      ],
      table: {
        columns: ["sujeito", "verbo", "exemplo"],
        rows: [
          ["I / you / we / they", "forma base", "they work"],
          ["he / she / it", "+ s", "she works"],
          ["he / she / it", "+ es (ch, sh, s, x, o)", "he watches"],
          ["he / she / it", "consoante + y → ies", "she studies"],
        ],
      },
    },
    {
      heading: "Negativa e pergunta usam do",
      body: [
        "Na negativa entra don't ou doesn't antes do verbo, e o verbo volta à forma base: She doesn't work. Nunca “she doesn't works”.",
        "Na pergunta, do ou does vai na frente: Do you work from home? Does she work from home? O verbo também fica na base.",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "She works from home."],
          ["negativa", "She doesn't work from home."],
          ["pergunta", "Does she work from home?"],
          ["resposta curta", "Yes, she does. / No, she doesn't."],
        ],
      },
    },
    {
      heading: "O que muda de verdade na fala",
      body: [
        "Do e does quase desaparecem na fala rápida: “D'you work from home?”, “D'she work from home?”. O ouvido precisa reconhecer o começo da frase, não a palavra inteira.",
        "Já o doesn't aparece bem marcado: “She doesn't work Sundays.” É a negativa mais importante do trabalho.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u2l2-a1",
      prompt: "She ___ from home.",
      options: ["work", "works", "working"],
      answer: 1,
      hint: "she leva s no verbo",
      explanation: "Com she, o verbo ganha s: She works from home.",
    },
    {
      kind: "type",
      id: "u2l2-a2",
      prompt: "He ___ at nine. (começar)",
      answer: ["starts"],
      explanation:
        "Com he, start vira starts: He starts at nine. O s marca a terceira pessoa.",
    },
    {
      kind: "choice",
      id: "u2l2-a3",
      prompt: "My brother ___ TV in the evening.",
      options: ["watch", "watches", "watchs"],
      answer: 1,
      hint: "watch termina em ch",
      explanation:
        "Depois de ch entra es: watches. “watchs” não existe em inglês.",
    },
    {
      kind: "build",
      id: "u2l2-a4",
      prompt: "Monte a negativa: “Ela não trabalha aos domingos.”",
      bank: ["She", "doesn't", "work", "on", "Sundays", "don't", "works"],
      answer: ["She", "doesn't", "work", "on", "Sundays"],
      hint: "depois de doesn't, verbo na base",
      explanation:
        "doesn't já carrega o s, então o verbo volta à base: She doesn't work on Sundays.",
    },
    {
      kind: "type",
      id: "u2l2-a5",
      prompt: "Does she ___ from home?",
      answer: ["work"],
      explanation:
        "Depois de does, o verbo fica na forma base: Does she work from home?",
    },
    {
      kind: "choice",
      id: "u2l2-a6",
      prompt: "___ you work from home?",
      options: ["Do", "Does", "Are"],
      answer: 0,
      explanation:
        "Com you, a pergunta começa com Do: Do you work from home?",
    },
    {
      kind: "type",
      id: "u2l2-a7",
      prompt: "He ___ answer emails in the morning. (negativa)",
      answer: ["doesn't", "does not"],
      hint: "negativa de he",
      explanation:
        "Com he, a negativa é doesn't: He doesn't answer emails in the morning.",
    },
    {
      kind: "build",
      id: "u2l2-a8",
      prompt: "Monte a pergunta: “Você começa às nove?”",
      bank: ["Do", "you", "start", "at", "nine", "Does", "starts"],
      answer: ["Do", "you", "start", "at", "nine"],
      explanation:
        "Com you, a pergunta começa com Do e o verbo na base: Do you start at nine?",
    },
    {
      kind: "type",
      id: "u2l2-a9",
      prompt: "Traduza para o inglês: “Ela não trabalha aos domingos.”",
      answer: ["she doesn't work on sundays", "she does not work on sundays"],
      explanation:
        "Negativa de terceira pessoa com doesn't e verbo na base: she doesn't work on Sundays.",
    },
    {
      kind: "choice",
      id: "u2l2-a10",
      prompt: "Qual é a forma certa de “go” com she?",
      options: ["goes", "gos", "gows"],
      answer: 0,
      explanation:
        "Verbo terminado em o recebe es: goes. Ela vai ao trabalho: She goes to work.",
    },
    {
      kind: "type",
      id: "u2l2-a11",
      prompt: "She ___ (study) English every day.",
      answer: ["studies"],
      hint: "consoante + y",
      explanation:
        "Study termina em consoante + y, então o y vira ies: She studies English.",
    },
    {
      kind: "choice",
      id: "u2l2-a12",
      prompt: "“Does he study English?” — “No, he ___.”",
      options: ["doesn't", "don't", "isn't"],
      answer: 0,
      explanation:
        "A resposta curta repete o auxiliar da pergunta: does → doesn't.",
    },
  ],
  task: {
    title: "Descreva o dia de outra pessoa",
    body:
      "Escolha alguém da sua casa ou do trabalho e conte a rotina dela em cinco frases: “She wakes up at ___. She starts work at ___. She doesn't work on ___.” Errou o s? Repita só o verbo, sem refazer a frase inteira.",
  },
};

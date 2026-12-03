import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "What time is it?",
  subtitle: "Horas, at/on/in e a agenda do dia",
  goal:
    "Dizer e perguntar as horas, marcar horários com at e descrever o dia de trabalho com eles.",
  minutes: 12,
  skills: ["vocabulario", "escuta", "fala"],
  newWords: [
    { term: "o'clock", translation: "em ponto" },
    { term: "half past", translation: "e meia (30 minutos)" },
    { term: "quarter past", translation: "e quinze (15 minutos)" },
    { term: "a.m.", translation: "da manhã (0h–12h)" },
    { term: "p.m.", translation: "da tarde e da noite (12h–24h)" },
    { term: "morning", translation: "manhã" },
    { term: "afternoon", translation: "tarde" },
    { term: "evening", translation: "noite, fim de tarde" },
    { term: "night", translation: "noite" },
    { term: "noon", translation: "meio-dia" },
  ],
  notebook: [
    {
      heading: "Como o inglês diz as horas",
      body: [
        "Hora cheia leva o'clock: It's six o'clock. Na fala rápida, o o'clock cai: It's six.",
        "Meia hora é half past: 6:30 = half past six. Quinze minutos é quarter past (6:15) ou quarter to (6:45 — quinze para as sete).",
        "Abreviaturas: 8 a.m. é da manhã, 8 p.m. é da noite. Não existe “8 in the morning” na agenda escrita.",
      ],
      table: {
        columns: ["hora", "como dizer", "observação"],
        rows: [
          ["6:00", "six o'clock", "hora cheia"],
          ["6:15", "quarter past six", "quinze depois"],
          ["6:30", "half past six", "meia hora"],
          ["6:45", "quarter to seven", "quinze para"],
          ["7 a.m. / 7 p.m.", "seven a.m. / seven p.m.", "manhã e noite"],
        ],
      },
    },
    {
      heading: "at, on, in: a preposição do tempo",
      body: [
        "Hora usa at: at nine, at half past six. Dia e data usam on: on Monday, on December 3rd. Parte do dia e mês usam in: in the morning, in July.",
        "Existe uma exceção que todo mundo usa: at night, não “in the night”.",
      ],
      table: {
        columns: ["preposição", "com o quê", "exemplos"],
        rows: [
          ["at", "hora e night", "at nine, at noon, at night"],
          ["on", "dia e data", "on Monday, on my birthday"],
          ["in", "parte do dia e mês", "in the morning, in July"],
        ],
      },
    },
    {
      heading: "A pergunta que você mais vai ouvir",
      body: [
        "What time is it? pede a hora. What time do you start? pede o horário da rotina, com do porque é ação, não to be.",
        "Na resposta com rotina, o horário vem com at: I start at nine. Na hora exata, é It's nine o'clock.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u2l3-a1",
      prompt: "“6:00” em inglês é…",
      options: ["six o'clock", "six hours", "six clock"],
      answer: 0,
      explanation:
        "Hora cheia leva o'clock: six o'clock. “Six hours” é duração de seis horas.",
    },
    {
      kind: "type",
      id: "u2l3-a2",
      prompt: "It's ___ past six. (6:30)",
      answer: ["half"],
      hint: "meia hora",
      explanation: "Meia hora é half past: It's half past six.",
    },
    {
      kind: "choice",
      id: "u2l3-a3",
      prompt: "I start ___ nine.",
      options: ["in", "on", "at"],
      answer: 2,
      explanation:
        "Hora sempre com at: at nine, at half past six. In é parte do dia e on é dia.",
    },
    {
      kind: "build",
      id: "u2l3-a4",
      prompt: "Monte a frase: “Eu trabalho das nove às seis.”",
      bank: ["I", "work", "from", "nine", "to", "six", "at"],
      answer: ["I", "work", "from", "nine", "to", "six"],
      hint: "from … to …",
      explanation:
        "Intervalo de horário é from … to …: I work from nine to six.",
    },
    {
      kind: "type",
      id: "u2l3-a5",
      prompt: "It's quarter ___ seven. (7:15)",
      answer: ["past"],
      explanation:
        "Quinze minutos depois é quarter past: It's quarter past seven.",
    },
    {
      kind: "choice",
      id: "u2l3-a6",
      prompt: "___ the morning I have breakfast.",
      options: ["In", "On", "At"],
      answer: 0,
      explanation:
        "Parte do dia usa in: in the morning. A exceção é at night.",
    },
    {
      kind: "type",
      id: "u2l3-a7",
      prompt: "Traduza para o inglês: “São seis e meia.”",
      answer: ["it's half past six", "it is half past six"],
      explanation:
        "Hora começa com it's e a meia hora é half past: it's half past six.",
    },
    {
      kind: "build",
      id: "u2l3-a8",
      prompt: "Monte a pergunta: “Que horas são?”",
      bank: ["What", "time", "is", "it", "are"],
      answer: ["What", "time", "is", "it"],
      explanation:
        "A pergunta fixa é What time is it? — it no fim, com is.",
    },
    {
      kind: "choice",
      id: "u2l3-a9",
      prompt: "I go to bed ___ night.",
      options: ["in", "at", "on"],
      answer: 1,
      explanation:
        "A exceção: at night, nunca “in the night”. In vale para morning, afternoon e evening.",
    },
    {
      kind: "type",
      id: "u2l3-a10",
      prompt: "I finish work ___ six. (hora)",
      answer: ["at"],
      explanation: "Hora sempre com at: I finish work at six.",
    },
    {
      kind: "choice",
      id: "u2l3-a11",
      prompt: "O que “a.m.” quer dizer?",
      options: ["da manhã (0h–12h)", "da noite (12h–24h)", "meio-dia"],
      answer: 0,
      explanation:
        "a.m. é a manhã, de meia-noite ao meio-dia. Meio-dia é noon.",
    },
    {
      kind: "type",
      id: "u2l3-a12",
      prompt: "Traduza para o inglês: “Eu começo às nove.”",
      answer: ["i start at nine"],
      explanation:
        "Rotina com horário: verbo na base e at antes da hora. I start at nine.",
    },
  ],
  task: {
    title: "Marque sua agenda em inglês",
    body:
      "Pegue três compromissos seus desta semana e diga cada um em voz alta com dia e hora: “I have a meeting on Monday at nine.” Se falar “in Monday”, repita só a preposição com o dia.",
  },
};

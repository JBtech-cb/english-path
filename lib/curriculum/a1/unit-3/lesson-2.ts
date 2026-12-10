import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "On the table",
  subtitle: "in, on, under: onde cada coisa fica",
  goal:
    "Dizer onde as coisas estão com in, on, under, next to, behind e in front of, sem trocar por “in the table”.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "in", translation: "dentro de" },
    { term: "on", translation: "em cima de" },
    { term: "under", translation: "embaixo de" },
    { term: "next to", translation: "ao lado de" },
    { term: "behind", translation: "atrás de" },
    { term: "in front of", translation: "na frente de" },
    { term: "between", translation: "entre (duas coisas)" },
    { term: "lamp", translation: "abajur, lâmpada" },
    { term: "clock", translation: "relógio de parede" },
    { term: "picture", translation: "quadro, foto" },
    { term: "wall", translation: "parede" },
    { term: "floor", translation: "chão, andar" },
    { term: "shelf", translation: "prateleira, estante" },
    { term: "drawer", translation: "gaveta" },
  ],
  notebook: [
    {
      heading: "in é dentro, on é em cima, under é embaixo",
      body: [
        "in é dentro de algo com limite, com paredes: in the drawer, in the box.",
        "on é em cima de uma superfície: on the table, on the wall, on the floor.",
        "under é embaixo: under the bed. E o erro clássico de brasileiro é traduzir “na mesa” por in — em cima da mesa é on the table.",
      ],
      table: {
        columns: ["preposição", "onde", "exemplo"],
        rows: [
          ["in", "dentro", "The keys are in the drawer."],
          ["on", "em cima", "The lamp is on the table."],
          ["under", "embaixo", "The cat is under the bed."],
          ["next to", "ao lado", "The bed is next to the window."],
          ["behind", "atrás", "The garden is behind the house."],
          ["in front of", "na frente", "The car is in front of the door."],
          ["between", "entre dois", "The clock is between the windows."],
        ],
      },
    },
    {
      heading: "next to, behind, in front of, between",
      body: [
        "next to é ao lado, encostado ou não. in front of é na frente, e o of faz parte da palavra: “in front the table” não existe.",
        "between pede duas coisas depois dele, ligadas por and: between the bed and the window. Só entre duas, não entre três.",
      ],
      examples: [
        { en: "The bed is next to the window.", pt: "A cama fica ao lado da janela." },
        { en: "The bookshelf is behind the sofa.", pt: "A estante fica atrás do sofá." },
        { en: "The lamp is between the bed and the window.", pt: "O abajur fica entre a cama e a janela." },
      ],
    },
    {
      heading: "A ordem: a coisa, o verbo, o lugar",
      body: [
        "O inglês coloca o lugar no fim da frase, nunca no meio: The lamp is on the table. Quem fica em primeiro é a coisa de que se fala.",
        "Para dizer que a coisa existe ali, junte as duas ideias: There is a lamp on the table. O there is apresenta, e o lugar fecha.",
      ],
      examples: [
        { en: "The clock is on the wall.", pt: "O relógio está na parede." },
        { en: "My keys are in the drawer.", pt: "Minhas chaves estão na gaveta." },
        { en: "There is a picture on the wall.", pt: "Tem um quadro na parede." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u3l2-a1",
      prompt: "The lamp is ___ the table.",
      options: ["in", "on", "under"],
      answer: 1,
      explanation:
        "Em cima da mesa é on the table. In seria dentro da mesa, o que não faz sentido.",
    },
    {
      kind: "type",
      id: "u3l2-a2",
      prompt: "The keys are ___ my bag. (dentro)",
      answer: ["in"],
      explanation:
        "Dentro de algo com limite é in: in my bag. On é em cima, na superfície.",
    },
    {
      kind: "choice",
      id: "u3l2-a3",
      prompt: "The cat is ___ the bed. (embaixo)",
      options: ["on", "under", "next to"],
      answer: 1,
      explanation:
        "Embaixo é under: under the bed. On deixaria o gato em cima da cama.",
    },
    {
      kind: "build",
      id: "u3l2-a4",
      prompt: "Monte a frase: “O quadro está na parede.”",
      bank: ["The", "picture", "is", "on", "the", "wall", "in"],
      answer: ["The", "picture", "is", "on", "the", "wall"],
      explanation:
        "Parede é superfície, então on the wall. A ordem é coisa + is + lugar, e o lugar fecha a frase.",
    },
    {
      kind: "type",
      id: "u3l2-a5",
      prompt: "The clock is ___ the wall.",
      answer: ["on"],
      explanation:
        "Na parede é on the wall, nunca in the wall. In the wall seria dentro do buraco da parede.",
    },
    {
      kind: "choice",
      id: "u3l2-a6",
      prompt: "The drawer is ___ the bed. (ao lado)",
      options: ["next to", "next", "near the"],
      answer: 0,
      explanation:
        "Ao lado é next to, com o to. “Next the bed” não existe em inglês.",
    },
    {
      kind: "build",
      id: "u3l2-a7",
      prompt: "Monte a frase: “O livro está na prateleira.”",
      bank: ["The", "book", "is", "on", "the", "shelf", "in"],
      answer: ["The", "book", "is", "on", "the", "shelf"],
      explanation:
        "Na prateleira é em cima de uma superfície: on the shelf. In seria dentro de uma caixa na prateleira.",
    },
    {
      kind: "dictation",
      id: "u3l2-a8",
      prompt: "Ouça e escreva a frase.",
      audio: "The lamp is on the table.",
      answer: ["the lamp is on the table"],
      explanation:
        "O ponto crítico é o on. Se você escreveu in, ouça de novo: em cima é on, dentro é in.",
    },
    {
      kind: "speak",
      id: "u3l2-a9",
      prompt: "Fale a frase no microfone.",
      audio: "My keys are in the drawer.",
      hint: "repita o final antes da frase inteira",
      explanation:
        "O fim é o que mais escapa: in the drawer. Repita só ele, depois a frase inteira sem parar.",
    },
    {
      kind: "choice",
      id: "u3l2-a10",
      prompt: "The picture is ___ the bed and the window.",
      options: ["between", "next", "behind"],
      answer: 0,
      explanation:
        "Entre duas coisas é between, e as duas vêm depois dele com and: between the bed and the window.",
    },
    {
      kind: "type",
      id: "u3l2-a11",
      prompt: "Traduza para o inglês: “O cachorro está embaixo da mesa.”",
      answer: ["the dog is under the table"],
      explanation:
        "Embaixo é under: the dog is under the table. E não esqueça o the antes de table.",
    },
    {
      kind: "build",
      id: "u3l2-a12",
      prompt: "Monte a frase: “Tem uma lâmpada ao lado da cama.”",
      bank: ["There", "is", "a", "lamp", "next", "to", "the", "bed", "on"],
      answer: ["There", "is", "a", "lamp", "next", "to", "the", "bed"],
      hint: "there is + coisa + lugar",
      explanation:
        "Existe + lugar: there is a lamp next to the bed. next to são duas palavras, e a cama é a cama do quarto, com the.",
    },
  ],
  task: {
    title: "Diga onde as coisas estão",
    body:
      "Escolha cinco objetos do seu quarto ou da sua sala e diga cada um com o lugar certo: “The lamp is next to the bed.” Se sair in onde era on, repita só a preposição e o objeto, sem refazer a frase toda.",
  },
};

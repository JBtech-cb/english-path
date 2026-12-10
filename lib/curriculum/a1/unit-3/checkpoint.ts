import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — My home",
  subtitle: "A unidade inteira numa situação só",
  goal:
    "Descrever a sua casa de ponta a ponta — o que existe, onde fica e como perguntar — sem regra decorada.",
  minutes: 8,
  skills: ["gramatica", "escuta", "fala", "leitura"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 3 ensinou: there is e there are, a ou an e some, as preposições in, on, under, next to, behind, in front of e between, e a pergunta com Is there ou Are there.",
        "Não é prova de gramática. É uma situação: alguém pergunta da sua casa, você descreve um cômodo e depois pergunta da casa da outra pessoa.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou o there is e o there are? Volte à lição 1. Errou a preposição? Lição 2. Errou a pergunta ou a resposta curta? Lição 3.",
        "A dica de cada atividade aponta a lição. E nas de ouvir e falar, toque no alto-falante antes de responder: o ouvido resolve mais rápido que a regra.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "cp3-a1",
      prompt: "There ___ a big kitchen in my apartment.",
      options: ["is", "are", "have"],
      answer: 0,
      explanation:
        "Uma cozinha é uma coisa só: there is. E “have” não apresenta o lugar, é posse.",
    },
    {
      kind: "type",
      id: "cp3-a2",
      prompt: "There ___ some chairs on the balcony.",
      answer: ["are"],
      explanation:
        "Some + plural pede are: there are some chairs. O lugar é on the balcony.",
    },
    {
      kind: "build",
      id: "cp3-a3",
      prompt: "Monte a frase: “O relógio está na parede da cozinha.”",
      bank: ["The", "clock", "is", "on", "the", "kitchen", "wall", "in"],
      answer: ["The", "clock", "is", "on", "the", "kitchen", "wall"],
      explanation:
        "Parede é superfície: on the kitchen wall, sem of. A ordem é coisa + is + lugar.",
    },
    {
      kind: "choice",
      id: "cp3-a4",
      prompt: "___ there any pictures in your bedroom?",
      options: ["Is", "Are", "Do"],
      answer: 1,
      explanation:
        "Pictures é plural: Are there any pictures? Do não entra na pergunta com there.",
    },
    {
      kind: "type",
      id: "cp3-a5",
      prompt: "The keys are ___ the drawer. (dentro)",
      answer: ["in"],
      explanation:
        "Dentro de algo com limite é in: in the drawer. On seria em cima da gaveta.",
    },
    {
      kind: "build",
      id: "cp3-a6",
      prompt: "Monte a negativa: “Não tem garagem no meu apartamento.”",
      bank: ["There", "isn't", "a", "garage", "in", "my", "apartment", "aren't"],
      answer: ["There", "isn't", "a", "garage", "in", "my", "apartment"],
      explanation:
        "Uma garagem só: isn't. O lugar fecha com in my apartment, sem the.",
    },
    {
      kind: "type",
      id: "cp3-a7",
      prompt: "“Is there a garden?” — “Yes, ___.”",
      answer: ["there is"],
      explanation:
        "A resposta curta repete there + is, sem contração na positiva: Yes, there is.",
    },
    {
      kind: "choice",
      id: "cp3-a8",
      prompt: "How many bathrooms ___ there?",
      options: ["is", "are", "do"],
      answer: 1,
      explanation:
        "How many pede plural e o verbo da pergunta é are: How many bathrooms are there?",
    },
    {
      kind: "dictation",
      id: "cp3-a9",
      prompt: "Ouça e escreva a frase.",
      audio: "There are two bedrooms in my house.",
      answer: ["there are two bedrooms in my house"],
      explanation:
        "Duas coisas: there are. E bedrooms é plural porque são dois quartos, não “two bedroom”.",
    },
    {
      kind: "speak",
      id: "cp3-a10",
      prompt: "Fale a frase no microfone.",
      audio: "The lamp is next to the bed.",
      hint: "next to soa quase como uma palavra só",
      explanation:
        "Se o navegador juntou next to numa palavra, está certo. O que não pode faltar é o the no fim: the bed.",
    },
    {
      kind: "type",
      id: "cp3-a11",
      prompt: "Traduza para o inglês: “Tem três cadeiras na cozinha.”",
      answer: ["there are three chairs in the kitchen"],
      explanation:
        "Três cadeiras é plural: there are. E o artigo não entra depois do número, como no português.",
    },
    {
      kind: "choice",
      id: "cp3-a12",
      prompt: "Qual frase está certa?",
      options: [
        "There is two windows in my room.",
        "There are two windows in my room.",
        "There have two windows in my room.",
      ],
      answer: 1,
      explanation:
        "Duas janelas é plural: there are. “There have” nunca existe, e o is só com uma coisa.",
    },
  ],
  task: {
    title: "Descreva a sua casa em quarenta segundos",
    body:
      "Grave quarenta segundos descrevendo a sua casa: um cômodo, o que existe nele e onde cada coisa fica. Depois pergunte de volta: “Is there a garden?” Sem parar a gravação para corrigir — ouça no fim e repita só as frases que travaram.",
  },
};

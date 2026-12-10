import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "Is there a garden?",
  subtitle: "Perguntar o que tem, com resposta curta",
  goal:
    "Perguntar o que existe numa casa com Is there…? e Are there…?, responder curto e perguntar quantidade com how many.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "garden", translation: "jardim, quintal" },
    { term: "garage", translation: "garagem" },
    { term: "balcony", translation: "varanda, sacada" },
    { term: "stairs", translation: "escada" },
    { term: "apartment", translation: "apartamento" },
    { term: "neighbour", translation: "vizinho, vizinha" },
    { term: "how many", translation: "quantos, quantas" },
    { term: "any", translation: "algum, alguma (pergunta e negativa)" },
    { term: "big", translation: "grande" },
    { term: "small", translation: "pequeno, pequena" },
    { term: "quiet", translation: "silencioso, tranquilo" },
    { term: "noisy", translation: "barulhento, barulhenta" },
  ],
  notebook: [
    {
      heading: "Perguntar é inverter o verbo",
      body: [
        "Com there is e there are, a pergunta é só a inversão: o verbo vai para a frente do there. Is there a garden? Are there any chairs?",
        "Não entra do nem does aqui. O verbo da pergunta é o mesmo da afirmativa, só mudou de lugar.",
      ],
      table: {
        columns: ["afirmativa", "pergunta"],
        rows: [
          ["There is a garden.", "Is there a garden?"],
          ["There are two bedrooms.", "Are there two bedrooms?"],
          ["There are some pictures.", "Are there any pictures?"],
        ],
      },
    },
    {
      heading: "Resposta curta: repete o verbo, não o lugar",
      body: [
        "A resposta curta é yes ou no, there e o verbo: Yes, there is. No, there isn't. Yes, there are. No, there aren't.",
        "Ela não repete o cômodo: “Yes, there is a garden” existe, mas no dia a dia se ouve só “Yes, there is”. A negativa sempre contrai.",
      ],
      examples: [
        { en: "Is there a garage? — No, there isn't.", pt: "Tem garagem? — Não." },
        { en: "Are there any chairs? — Yes, there are.", pt: "Tem cadeiras? — Tem." },
        { en: "Is there a garden? — Yes, there is.", pt: "Tem jardim? — Tem." },
      ],
    },
    {
      heading: "how many e any",
      body: [
        "Para quantidade, a pergunta começa com how many e o plural vem depois: How many bedrooms are there? A resposta pode ser só o número: Two.",
        "Nas perguntas e negativas, some vira any. E o plural depois de how many não leva artigo: “How many the bedrooms” não existe.",
      ],
      examples: [
        { en: "How many bathrooms are there?", pt: "Quantos banheiros tem?" },
        { en: "Are there any pictures in the living room?", pt: "Tem quadros na sala?" },
        { en: "How many bedrooms are there? — Two.", pt: "Quantos quartos tem? — Dois." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u3l3-a1",
      prompt: "___ a garden in your house?",
      options: ["Is there", "Are there", "There is"],
      answer: 0,
      explanation:
        "Uma coisa só e pergunta: Is there a garden? Na pergunta o verbo vem antes do there.",
    },
    {
      kind: "type",
      id: "u3l3-a2",
      prompt: "___ there any chairs in the kitchen?",
      answer: ["are"],
      explanation:
        "Chairs é plural, então a pergunta começa com Are there. O any acompanha o plural.",
    },
    {
      kind: "build",
      id: "u3l3-a3",
      prompt: "Monte a pergunta: “Tem um jardim na sua casa?”",
      bank: ["Is", "there", "a", "garden", "in", "your", "house", "are"],
      answer: ["Is", "there", "a", "garden", "in", "your", "house"],
      explanation:
        "A pergunta começa com Is there e o lugar fecha: in your house. Nada de do nessa pergunta.",
    },
    {
      kind: "choice",
      id: "u3l3-a4",
      prompt: "“Is there a garage?” — “No, ___.”",
      options: ["there isn't", "it isn't", "there aren't"],
      answer: 0,
      explanation:
        "A resposta curta repete there e o verbo da pergunta: No, there isn't. It isn't fala de outra coisa.",
    },
    {
      kind: "type",
      id: "u3l3-a5",
      prompt: "How many bedrooms ___ there?",
      answer: ["are"],
      explanation:
        "How many pede plural e o verbo da pergunta é are: How many bedrooms are there?",
    },
    {
      kind: "build",
      id: "u3l3-a6",
      prompt: "Monte a pergunta: “Quantos banheiros tem?”",
      bank: ["How", "many", "bathrooms", "are", "there", "is"],
      answer: ["How", "many", "bathrooms", "are", "there"],
      explanation:
        "A ordem é how many + plural + are there. O is não entra porque bathrooms é plural.",
    },
    {
      kind: "choice",
      id: "u3l3-a7",
      prompt: "___ there any pictures on the wall?",
      options: ["Is", "Are", "Do"],
      answer: 1,
      explanation:
        "Pictures é plural e a pergunta é com there: Are there any pictures? Do não entra com there is ou there are.",
    },
    {
      kind: "type",
      id: "u3l3-a8",
      prompt: "“Are there any chairs?” — “Yes, ___.”",
      answer: ["there are"],
      explanation:
        "A resposta curta positiva repete there + are, sem contração: Yes, there are.",
    },
    {
      kind: "dictation",
      id: "u3l3-a9",
      prompt: "Ouça e escreva a pergunta.",
      audio: "Is there a garden in your house?",
      answer: ["is there a garden in your house"],
      hint: "a pergunta começa pelo verbo",
      explanation:
        "A pergunta começa com is there e termina com house. O your é fácil de esquecer quando a frase é longa.",
    },
    {
      kind: "speak",
      id: "u3l3-a10",
      prompt: "Fale a resposta no microfone.",
      audio: "No, there isn't a garage.",
      hint: "não esqueça a contração isn't",
      explanation:
        "A negativa de there is é isn't, numa palavra só. Se o navegador escreveu “is not”, ouviu certo: as duas formas valem.",
    },
    {
      kind: "choice",
      id: "u3l3-a11",
      prompt: "“How many bedrooms are there?” — “___.”",
      options: ["There are two.", "There is two.", "It has two."],
      answer: 0,
      explanation:
        "Com plural, there are. O is apareceria só se fosse um: There is one.",
    },
    {
      kind: "type",
      id: "u3l3-a12",
      prompt: "Traduza para o inglês: “Tem uma varanda no meu apartamento.”",
      answer: ["there is a balcony in my apartment"],
      explanation:
        "Uma varanda é uma coisa só: there is a balcony. O lugar entra com in e my, sem the.",
    },
  ],
  task: {
    title: "Pergunte e responda sobre a casa",
    body:
      "Pergunte em voz alta cinco coisas sobre a casa de alguém: “Is there a garden? Are there any pictures in the living room?” Depois responda você mesmo com a resposta curta: “Yes, there is.” / “No, there aren't.” O objetivo é a pergunta e a resposta saírem sem tradução.",
  },
};

import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "There is a table",
  subtitle: "O “tem” do inglês: there is e there are",
  goal:
    "Dizer o que existe em cada cômodo da sua casa, escolhendo entre there is e there are e usando a, an ou some.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "house", translation: "casa" },
    {
      term: "home",
      translation: "casa, lar",
      note: "home é onde você mora; house é o prédio",
    },
    { term: "room", translation: "quarto, sala (cômodo)" },
    { term: "kitchen", translation: "cozinha" },
    { term: "bedroom", translation: "quarto de dormir" },
    { term: "bathroom", translation: "banheiro" },
    { term: "living room", translation: "sala de estar" },
    { term: "table", translation: "mesa" },
    { term: "chair", translation: "cadeira" },
    { term: "sofa", translation: "sofá" },
    { term: "armchair", translation: "poltrona" },
    { term: "window", translation: "janela" },
    { term: "door", translation: "porta" },
    { term: "some", translation: "alguns, algumas" },
  ],
  notebook: [
    {
      heading: "“Tem” não é have: é there",
      body: [
        "Em português a gente diz “tem uma mesa na cozinha” sem sujeito. Em inglês a frase também não tem sujeito: ela começa por there is ou there are.",
        "O there aqui não quer dizer “lá”. Ele só ocupa o lugar do sujeito, e o verbo muda com o que vem depois dele.",
      ],
      table: {
        columns: ["o que existe", "como começar", "exemplo"],
        rows: [
          ["uma coisa", "there is", "There is a table."],
          ["duas ou mais coisas", "there are", "There are two chairs."],
          ["algumas, sem dizer quantas", "there are some", "There are some books."],
          ["nenhuma (negativa)", "there isn't / aren't", "There isn't a bed."],
        ],
      },
    },
    {
      heading: "A escolha é pelo que vem depois do verbo",
      body: [
        "Não é pela pessoa e nem pelo lugar: is quando a primeira coisa é uma só, are quando ela é plural.",
        "Se a lista começa no singular, o verbo acompanha a primeira: There is a bed and a table. Troque a ordem e o verbo troca junto: There are two chairs and a table.",
        "E não traduza “tem” por have: “Tem uma mesa na cozinha” é There is a table in the kitchen, nunca “It has a table”.",
      ],
      table: {
        columns: ["frase", "por quê"],
        rows: [
          ["There is a bathroom.", "uma coisa"],
          ["There are three bedrooms.", "plural"],
          ["There are some pictures on the wall.", "some pede plural"],
          ["There isn't a garage.", "negar uma coisa"],
        ],
      },
      examples: [
        {
          en: "There is a small kitchen in my house.",
          pt: "Tem uma cozinha pequena na minha casa.",
        },
        {
          en: "There are two chairs in the living room.",
          pt: "Tem duas cadeiras na sala.",
        },
        {
          en: "There are some pictures on the wall.",
          pt: "Tem alguns quadros na parede.",
        },
        {
          en: "There isn't a table in the kitchen.",
          pt: "Não tem mesa na cozinha.",
        },
      ],
    },
    {
      heading: "a, an e some dentro da frase",
      body: [
        "Uma coisa no singular, mencionada pela primeira vez, leva a ou an. A escolha é pelo som: a table, an armchair.",
        "Na negativa e na pergunta, some vira any: There aren't any chairs. Is there a table?",
      ],
      examples: [
        { en: "There is an armchair in the living room.", pt: "Tem uma poltrona na sala." },
        { en: "There aren't any chairs in my room.", pt: "Não tem cadeira no meu quarto." },
        { en: "Is there a table in the kitchen?", pt: "Tem mesa na cozinha?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u3l1-a1",
      prompt: "___ a table in the kitchen.",
      options: ["There is", "There are", "It has"],
      answer: 0,
      explanation:
        "Uma mesa é uma coisa só, então there is. It has seria “ele tem”, que não apresenta o lugar.",
    },
    {
      kind: "type",
      id: "u3l1-a2",
      prompt: "There ___ two chairs in my room.",
      answer: ["are"],
      explanation:
        "Duas cadeiras é plural: there are. O verbo segue a coisa, não o cômodo.",
    },
    {
      kind: "build",
      id: "u3l1-a3",
      prompt: "Monte a frase: “Tem um sofá na sala.”",
      bank: ["There", "is", "a", "sofa", "in", "the", "living", "room", "are"],
      answer: ["There", "is", "a", "sofa", "in", "the", "living", "room"],
      hint: "there is + coisa + lugar",
      explanation:
        "Uma coisa, então there is; a sala é the living room, um lugar específico.",
    },
    {
      kind: "choice",
      id: "u3l1-a4",
      prompt: "There ___ some pictures on the wall.",
      options: ["is", "are", "be"],
      answer: 1,
      explanation:
        "Some + plural pede are: there are some pictures. O on the wall é o lugar.",
    },
    {
      kind: "type",
      id: "u3l1-a5",
      prompt: "There ___ a bathroom in my house. (negativa)",
      answer: ["isn't", "is not"],
      explanation:
        "Negar uma coisa só: is + not, que vira isn't. There isn't a bathroom.",
    },
    {
      kind: "choice",
      id: "u3l1-a6",
      prompt: "Como se diz “Tem uma janela no quarto”?",
      options: [
        "The bedroom has a window.",
        "There is a window in the bedroom.",
        "There are a window in the bedroom.",
      ],
      answer: 1,
      explanation:
        "Para apresentar o que existe no lugar, o inglês usa there is. “The bedroom has…” fala do que o quarto possui, e é outra frase.",
    },
    {
      kind: "build",
      id: "u3l1-a7",
      prompt: "Monte a negativa: “Não tem mesa na cozinha.”",
      bank: ["There", "isn't", "a", "table", "in", "the", "kitchen", "aren't"],
      answer: ["There", "isn't", "a", "table", "in", "the", "kitchen"],
      explanation:
        "Uma mesa só: isn't. O lugar fecha a frase, com in the kitchen.",
    },
    {
      kind: "type",
      id: "u3l1-a8",
      prompt: "Traduza para o inglês: “Tem duas portas na sala.”",
      answer: ["there are two doors in the living room"],
      explanation:
        "Duas portas é plural: there are. E o artigo não entra depois do número, como no português “duas as portas”.",
    },
    {
      kind: "dictation",
      id: "u3l1-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "There is a small table in my room.",
      answer: [
        "there is a small table in my room",
        "there's a small table in my room",
      ],
      hint: "clique no alto-falante quantas vezes precisar",
      explanation:
        "Duas coisas para conferir: o is (uma mesa só) e o a antes de small table. A contração there's vale igual.",
    },
    {
      kind: "speak",
      id: "u3l1-a10",
      prompt: "Fale a frase no microfone.",
      audio: "There is a door in my bedroom.",
      hint: "fale devagar e não corte o fim",
      explanation:
        "Se o navegador entendeu outra coisa, repita primeiro o fim — “in my bedroom” — e depois a frase inteira.",
    },
    {
      kind: "choice",
      id: "u3l1-a11",
      prompt: "There are ___ chairs in the living room.",
      options: ["any", "some", "a"],
      answer: 1,
      explanation:
        "Afirmativa com plural usa some. Any aparece em negativa e pergunta.",
    },
    {
      kind: "build",
      id: "u3l1-a12",
      prompt: "Monte a frase: “Tem três quartos na minha casa.”",
      bank: ["There", "are", "three", "bedrooms", "in", "my", "house", "is"],
      answer: ["There", "are", "three", "bedrooms", "in", "my", "house"],
      explanation:
        "Três quartos é plural: there are. “My house” não leva the, porque é a sua casa, não uma casa específica entre outras.",
    },
  ],
  task: {
    title: "Diga o que tem na sua casa",
    body:
      "Escolha um cômodo e fale em voz alta seis coisas que existem nele: “There is a bed. There are two chairs.” No fim, grave vinte segundos repetindo sem olhar a tabela. Se travar no there, comece a frase por ele em voz alta antes de completar.",
  },
};

import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — Getting around",
  subtitle: "Você pergunta, entende e chega ao destino",
  goal:
    "Resolver uma ida a um lugar nova: perguntar onde fica, entender a direção e escolher o transporte, do começo ao fim.",
  minutes: 9,
  skills: ["gramatica", "escuta", "fala", "leitura"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 5 ensinou: Excuse me com where is, is there e how do I get to; as ordens go straight, turn left e take the first street; on the left, next to, across from e between; e o transporte com by bus, on foot, take the metro e get off at.",
        "Não é prova de gramática. É uma situação: você sai de um hotel e precisa chegar ao aeroporto.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou a pergunta? Lição 1. Errou a direção ou o ponto de referência? Lição 2. Errou o meio de transporte, o bilhete ou a parada? Lição 3.",
        "Nas atividades de ouvir e falar, toque no alto-falante antes de responder. A frase pronta se reconhece pelo som antes da regra.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "cp5-a1",
      prompt: "Excuse me, ___ there a station near here?",
      options: ["is", "are", "do"],
      answer: 0,
      explanation:
        "There is para um lugar no singular: Is there a station…? O are pediria plural, e do não entra em pergunta com there.",
    },
    {
      kind: "build",
      id: "cp5-a2",
      prompt: "Monte: “Como eu chego ao museu?”",
      bank: ["How", "do", "I", "get", "to", "the", "museum", "go"],
      answer: ["How", "do", "I", "get", "to", "the", "museum"],
      explanation:
        "How do I get to the museum? O get pede to antes do lugar; sem o to a frase não fecha.",
    },
    {
      kind: "type",
      id: "cp5-a3",
      prompt: "Complete: “___ straight and turn left at the corner.” (Siga)",
      answer: ["go"],
      explanation:
        "A direção é imperativo: Go straight. O verbo vem primeiro e o you fica fora.",
    },
    {
      kind: "choice",
      id: "cp5-a4",
      prompt:
        "The hotel is ___ the station. It is on the other side of the street.",
      options: ["next to", "across from", "between"],
      answer: 1,
      explanation:
        "Do outro lado da rua é across from. Next to seria ao lado, no mesmo lado; between pediria dois lugares com and.",
    },
    {
      kind: "build",
      id: "cp5-a5",
      prompt: "Monte: “O hotel fica entre o banco e a estação.”",
      bank: ["The", "hotel", "is", "between", "the", "bank", "and", "the", "station", "to"],
      answer: ["The", "hotel", "is", "between", "the", "bank", "and", "the", "station"],
      hint: "between A and B",
      explanation:
        "Between vem seguido de and, não de to: between the bank and the station.",
    },
    {
      kind: "type",
      id: "cp5-a6",
      prompt: "Traduza para o inglês: “Desça na segunda parada.”",
      answer: ["get off at the second stop"],
      explanation:
        "Get off at the second stop. Descer é get off, e o lugar entra com at.",
    },
    {
      kind: "choice",
      id: "cp5-a7",
      prompt: "“How do I get to the station?” — “___ metro. It's fast.”",
      options: ["By", "On", "In"],
      answer: 0,
      explanation:
        "By metro = de metrô, sem artigo. On the metro é “dentro do metrô”, e a pé é on foot.",
    },
    {
      kind: "type",
      id: "cp5-a8",
      prompt: "Complete: “It's the ___ street on the left.” (primeira)",
      answer: ["first"],
      explanation:
        "First é o primeiro. O ordinal fica antes de street: the first street on the left.",
    },
    {
      kind: "dictation",
      id: "cp5-a9",
      prompt: "Ouça e escreva a direção inteira.",
      audio: "Go straight for two blocks and turn right at the traffic light.",
      answer: [
        "go straight for two blocks and turn right at the traffic light",
      ],
      hint: "duas ordens e um ponto de referência no fim",
      explanation:
        "Go straight for two blocks e turn right, ligadas por and. O semáforo fecha com at the traffic light.",
    },
    {
      kind: "speak",
      id: "cp5-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Excuse me, is there a bus stop near here?",
      hint: "bus stop sai como uma palavra só",
      explanation:
        "Se o microfone perdeu o near here, repita só “near here” e depois a frase inteira. O Excuse me é o que mais costuma faltar.",
    },
    {
      kind: "context",
      id: "cp5-a11",
      prompt:
        "Você perguntou ao motorista se o ônibus vai para o centro. Ouça a resposta e pergunte onde precisa descer — em inglês.",
      context: "Yes, this bus goes downtown.",
      answer: [
        "where do i get off",
        "where should i get off",
        "where do i get off for downtown",
        "where do i need to get off",
        "which stop do i get off",
      ],
      explanation:
        "Where do I get off? é a pergunta certa dentro do ônibus. O do entra porque a pergunta é no presente com I.",
    },
    {
      kind: "order",
      id: "cp5-a12",
      prompt:
        "Coloque o diálogo em ordem: você sai do hotel e pergunta como chegar ao aeroporto.",
      bank: [
        "Is it far?",
        "Take the metro. The station is across from this hotel.",
        "Thank you very much!",
        "Excuse me, how do I get to the airport?",
        "No, it's ten minutes. Get off at the second stop.",
      ],
      answer: [
        "Excuse me, how do I get to the airport?",
        "Take the metro. The station is across from this hotel.",
        "Is it far?",
        "No, it's ten minutes. Get off at the second stop.",
        "Thank you very much!",
      ],
      hint: "a pergunta abre; a direção vem antes da pergunta de distância",
      explanation:
        "Você pergunta, ouve a direção com o ponto de referência, pergunta se é longe, ouve o tempo e a parada, e agradece.",
    },
  ],
  task: {
    title: "A situação inteira em voz alta",
    body:
      "Você está na porta de um hotel e quer ir ao aeroporto. Fale sozinho, em quatro falas: pergunte a direção, diga como vai, pergunte quanto tempo leva e pergunte onde descer. Depois repita mudando só o destino: the museum, the station, the bus stop.",
  },
};
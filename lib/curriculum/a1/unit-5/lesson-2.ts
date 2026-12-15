import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "Go straight and turn left",
  subtitle: "Entender e dar direções na rua",
  goal:
    "Seguir e dar uma direção simples: go straight, turn left, turn right, a primeira rua e os pontos de referência com next to, across from e between.",
  minutes: 14,
  skills: ["gramatica", "vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "go straight", translation: "siga em frente" },
    { term: "turn left", translation: "vire à esquerda" },
    { term: "turn right", translation: "vire à direita" },
    { term: "on the left", translation: "à esquerda (do seu lado)" },
    { term: "on the right", translation: "à direita (do seu lado)" },
    { term: "corner", translation: "esquina" },
    { term: "block", translation: "quarteirão" },
    { term: "traffic light", translation: "semáforo" },
    { term: "first", translation: "primeiro" },
    { term: "next to", translation: "ao lado de" },
    { term: "across from", translation: "em frente a, do outro lado da rua" },
    { term: "in front of", translation: "na frente de" },
    { term: "between", translation: "entre" },
    { term: "behind", translation: "atrás de" },
  ],
  notebook: [
    {
      heading: "A direção é uma ordem curta",
      body: [
        "Em inglês, a direção é o imperativo: o verbo vem primeiro e o you fica de fora. Go straight. Turn left. Take the first street. Stop.",
        "Para suavizar, o please entra no fim: Turn right at the corner, please. O verbo não muda: não existe “you go straight” na direção.",
        "Take the first street on the right quer dizer “pegue a primeira rua à direita”. O first fica antes de street.",
      ],
      table: {
        columns: ["português", "inglês"],
        rows: [
          ["Siga em frente por dois quarteirões.", "Go straight for two blocks."],
          ["Vire à esquerda na esquina.", "Turn left at the corner."],
          ["Pegue a primeira rua à direita.", "Take the first street on the right."],
        ],
      },
    },
    {
      heading: "Onde exatamente fica o lugar",
      body: [
        "on the left e on the right dizem de que lado da rua o lugar está, na sua direção: The station is on the left.",
        "next to é ao lado: The bank is next to the pharmacy. between é entre dois: between the hotel and the bank — sempre com and, nunca com to.",
        "across from é do outro lado da rua. in front of é na frente, do mesmo lado da calçada. behind é atrás.",
      ],
      table: {
        columns: ["inglês", "onde é"],
        rows: [
          ["next to the bank", "ao lado do banco"],
          ["across from the hotel", "do outro lado da rua, em frente ao hotel"],
          ["in front of the station", "na frente da estação"],
          ["between the bank and the pharmacy", "entre o banco e a farmácia"],
          ["behind the hotel", "atrás do hotel"],
        ],
      },
    },
    {
      heading: "on your left ou on the left?",
      body: [
        "As duas formas estão certas. on your left fala direto com quem está ouvindo: The bank is on your left. on the left descreve o lugar: The bank is on the left.",
        "Nos dois casos o lado é o de quem caminha, não o seu. Se a pessoa virou, o lado muda junto com ela.",
      ],
      examples: [
        { en: "Go straight and turn right at the traffic light.", pt: "Siga em frente e vire à direita no semáforo." },
        { en: "The museum is across from the bank.", pt: "O museu fica em frente ao banco, do outro lado da rua." },
        { en: "It's the first street on the left.", pt: "É a primeira rua à esquerda." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u5l2-a1",
      prompt: "___ straight for two blocks.",
      options: ["Go", "Take", "Turn"],
      answer: 0,
      explanation:
        "Go straight é “siga em frente”. Take pede o que você pega (a street, the bus) e turn pede left ou right.",
    },
    {
      kind: "build",
      id: "u5l2-a2",
      prompt: "Monte: “Vire à direita na esquina.”",
      bank: ["Turn", "right", "at", "the", "corner", "left"],
      answer: ["Turn", "right", "at", "the", "corner"],
      hint: "Turn + lado + at the corner",
      explanation:
        "Turn right at the corner. O ponto de referência entra com at; left é o oposto de right.",
    },
    {
      kind: "type",
      id: "u5l2-a3",
      prompt: "Complete: “Turn ___ at the traffic light.” (à esquerda)",
      answer: ["left"],
      explanation:
        "Turn left no semáforo. O traffic light é o semáforo e vem depois de at the.",
    },
    {
      kind: "choice",
      id: "u5l2-a4",
      prompt:
        "The pharmacy is ___ the bank. They are side by side, on the same side of the street.",
      options: ["between", "next to", "across from"],
      answer: 1,
      explanation:
        "Next to é ao lado, no mesmo lado da rua. Across from seria do outro lado; between pede dois lugares com and.",
    },
    {
      kind: "build",
      id: "u5l2-a5",
      prompt: "Monte: “O banco fica em frente ao hotel, do outro lado da rua.”",
      bank: ["The", "bank", "is", "across", "from", "the", "hotel", "next", "to"],
      answer: ["The", "bank", "is", "across", "from", "the", "hotel"],
      hint: "do outro lado da rua: across from",
      explanation:
        "Across from é do outro lado da rua. Next to é ao lado; in front of é na frente, do mesmo lado da calçada.",
    },
    {
      kind: "type",
      id: "u5l2-a6",
      prompt: "Traduza para o inglês: “O banco fica entre o hotel e a farmácia.”",
      answer: ["the bank is between the hotel and the pharmacy"],
      explanation:
        "Between A and B: between the hotel and the pharmacy. Depois de between não se usa to, e sim and.",
    },
    {
      kind: "choice",
      id: "u5l2-a7",
      prompt:
        "“Where is the station?” — “It's ___ your left, next to the bakery.”",
      options: ["in", "on", "at"],
      answer: 1,
      explanation:
        "On your left / on your right é a forma de dizer “à sua esquerda” e “à sua direita”.",
    },
    {
      kind: "build",
      id: "u5l2-a8",
      prompt: "Monte: “É a primeira rua à direita.”",
      bank: ["It's", "the", "first", "street", "on", "the", "right", "left"],
      answer: ["It's", "the", "first", "street", "on", "the", "right"],
      hint: "first antes de street",
      explanation:
        "It's the first street on the right. O first fica antes do substantivo, como em “the first bus”.",
    },
    {
      kind: "dictation",
      id: "u5l2-a9",
      prompt: "Ouça e escreva a direção inteira.",
      audio: "Go straight and turn right at the corner.",
      answer: ["go straight and turn right at the corner"],
      hint: "duas ordens ligadas por and",
      explanation:
        "São duas ordens em uma frase: go straight e turn right, ligadas por and. A esquina fecha com at the corner.",
    },
    {
      kind: "speak",
      id: "u5l2-a10",
      prompt: "Fale a direção no microfone.",
      audio: "The station is on the left, next to the bank.",
      hint: "on the left e next to: junte cada par",
      explanation:
        "Se o microfone perdeu o next to, repita só “next to the bank” e depois a frase toda. O left e o right é que decidem o caminho.",
    },
    {
      kind: "context",
      id: "u5l2-a11",
      prompt:
        "Um turista perguntou onde fica a farmácia. Ouça a pergunta e responda em inglês: ela fica à direita, ao lado do banco.",
      context: "Excuse me, where is the pharmacy?",
      answer: [
        "it's on the right next to the bank",
        "it is on the right next to the bank",
        "it's on the right beside the bank",
      ],
      explanation:
        "It's on the right, next to the bank. A direção vem primeiro e o ponto de referência fecha a resposta.",
    },
    {
      kind: "order",
      id: "u5l2-a12",
      prompt: "Coloque o diálogo em ordem: você pergunta e o morador explica.",
      bank: [
        "Is it far?",
        "Excuse me, how do I get to the museum?",
        "Thank you!",
        "Go straight for two blocks and turn left.",
        "No, it's five minutes from here.",
      ],
      answer: [
        "Excuse me, how do I get to the museum?",
        "Go straight for two blocks and turn left.",
        "Is it far?",
        "No, it's five minutes from here.",
        "Thank you!",
      ],
      hint: "a dúvida da distância vem depois da direção",
      explanation:
        "Primeiro a pergunta, depois a direção, depois “Is it far?” com a resposta da distância e, por fim, o agradecimento.",
    },
  ],
  task: {
    title: "Dê a direção da sua casa",
    body:
      "Escolha um lugar perto da sua casa — padaria, farmácia, ponto de ônibus — e dê a direção em voz alta, sem ler, em três frases: Go straight…, Turn left/right at…, It's on the right, next to…. Depois faça o mesmo caminho de volta, mudando só left e right.",
  },
};

import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "By bus or by metro?",
  subtitle: "Ônibus, metrô, táxi e a pé",
  goal:
    "Perguntar como chegar a um lugar e falar do transporte: which bus, take the metro, get off at…, on foot e o preço do bilhete.",
  minutes: 13,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "how do I get to", translation: "como eu chego a" },
    { term: "bus", translation: "ônibus" },
    { term: "metro", translation: "metrô" },
    { term: "train", translation: "trem" },
    { term: "taxi", translation: "táxi" },
    { term: "ticket", translation: "bilhete, passagem" },
    { term: "take", translation: "pegar (um ônibus, um metrô)" },
    { term: "get off", translation: "descer (do ônibus, do metrô)" },
    { term: "stop", translation: "parada" },
    { term: "on foot", translation: "a pé" },
    { term: "walk", translation: "andar, caminhar" },
    { term: "airport", translation: "aeroporto" },
    { term: "museum", translation: "museu" },
    { term: "how long", translation: "quanto tempo" },
    { term: "third", translation: "terceiro" },
  ],
  notebook: [
    {
      heading: "Como eu chego?",
      body: [
        "A pergunta completa é How do I get to…? — “Como eu chego a…?”. O to é obrigatório: How do I get to the airport?",
        "A resposta diz o meio de transporte: By bus. By metro. By taxi. A pé é diferente: on foot, sem by.",
        "Para escolher a linha, pergunte Which bus goes to…? (Qual ônibus vai para…?). Para saber o tempo, How long does it take? — It takes twenty minutes.",
      ],
      table: {
        columns: ["pergunta", "resposta natural"],
        rows: [
          ["How do I get to the station?", "Take the metro. It's fast."],
          ["Which bus goes to the museum?", "The number ten."],
          ["How much is a ticket?", "It's two dollars."],
          ["How long does it take?", "About twenty minutes."],
        ],
      },
    },
    {
      heading: "take, get on, get off",
      body: [
        "Take é o verbo para pegar o transporte: take the bus, take the metro, take a taxi. Também serve para a rua: take the first street on the left.",
        "Get off é descer: Get off at the third stop. Get on é entrar: Get on at the station.",
        "O lugar onde você desce entra com at: get off at the airport, get off at the second stop.",
      ],
      examples: [
        { en: "Take the metro and get off at the third stop.", pt: "Pegue o metrô e desça na terceira parada." },
        { en: "I go to work by bus every day.", pt: "Eu vou ao trabalho de ônibus todos os dias." },
        { en: "It's near. You can go on foot.", pt: "É perto. Você pode ir a pé." },
      ],
    },
    {
      heading: "by + transporte, on foot",
      body: [
        "Para dizer “de ônibus”, “de metrô”, “de carro”, o inglês usa by sem artigo: by bus, by metro, by train, by taxi, by car.",
        "A pé é a exceção: on foot. E o verbo é walk ou go: I walk to work, I go to work on foot.",
        "Dentro do veículo, porém, usa-se on: on the bus, on the metro, on the train.",
      ],
      table: {
        columns: ["português", "inglês"],
        rows: [
          ["Vou de metrô.", "I go by metro."],
          ["Vou a pé.", "I go on foot. / I walk."],
          ["Estou no ônibus.", "I'm on the bus."],
          ["Desço na terceira parada.", "I get off at the third stop."],
        ],
      },
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u5l3-a1",
      prompt: "How do I get ___ the airport?",
      options: ["to", "in", "at"],
      answer: 0,
      explanation:
        "Get to é “chegar a”. Get in e get at não formam essa pergunta; get in aparece em “entrar no carro”.",
    },
    {
      kind: "build",
      id: "u5l3-a2",
      prompt: "Monte: “Eu pego o metrô todos os dias.”",
      bank: ["I", "take", "the", "metro", "every", "day", "get"],
      answer: ["I", "take", "the", "metro", "every", "day"],
      hint: "take the metro = pegar o metrô",
      explanation:
        "Take the metro é pegar o metrô; every day fecha a ideia de rotina. O get não entra aqui: get off é descer.",
    },
    {
      kind: "type",
      id: "u5l3-a3",
      prompt: "Complete: “___ bus goes to the museum?” (Qual)",
      answer: ["which"],
      explanation:
        "Which bus pergunta qual linha, entre as que existem. What bus também se ouve, mas which é o mais natural.",
    },
    {
      kind: "choice",
      id: "u5l3-a4",
      prompt: "I go to work ___ bus.",
      options: ["by", "on", "in"],
      answer: 0,
      explanation:
        "By bus = de ônibus, sem artigo. On the bus é “dentro do ônibus”, e in só entraria em “in a car”.",
    },
    {
      kind: "build",
      id: "u5l3-a5",
      prompt: "Monte: “Desça na terceira parada.”",
      bank: ["Get", "off", "at", "the", "third", "stop", "on"],
      answer: ["Get", "off", "at", "the", "third", "stop"],
      hint: "descer = get off; a parada entra com at",
      explanation:
        "Get off at the third stop. O off é o que dá a ideia de sair; get on seria entrar. O third fica antes de stop.",
    },
    {
      kind: "type",
      id: "u5l3-a6",
      prompt: "Traduza para o inglês: “Quanto custa um bilhete?”",
      answer: ["how much is a ticket", "how much is the ticket"],
      explanation:
        "How much is…? pergunta o preço. Ticket é o bilhete; “How much a ticket?” sem is não é pergunta.",
    },
    {
      kind: "choice",
      id: "u5l3-a7",
      prompt: "“How long does it take?” — “___ twenty minutes.”",
      options: ["It takes", "It makes", "It goes"],
      answer: 0,
      explanation:
        "How long does it take? pergunta quanto tempo leva; a resposta começa por It takes + tempo.",
    },
    {
      kind: "build",
      id: "u5l3-a8",
      prompt: "Monte: “Você vai a pé ou de ônibus?”",
      bank: ["Do", "you", "go", "on", "foot", "or", "by", "bus", "to"],
      answer: ["Do", "you", "go", "on", "foot", "or", "by", "bus"],
      hint: "a pé é on foot, sem by",
      explanation:
        "A pé é on foot, sem by. De ônibus é by bus. A pergunta começa com Do porque é uma escolha entre duas coisas.",
    },
    {
      kind: "dictation",
      id: "u5l3-a9",
      prompt: "Ouça e escreva a instrução inteira.",
      audio: "Take the metro and get off at the third stop.",
      answer: ["take the metro and get off at the third stop"],
      hint: "começa com take e tem get off no meio",
      explanation:
        "Take the metro é pegar o metrô; get off at the third stop é descer na terceira parada. O at fica antes do lugar onde você desce.",
    },
    {
      kind: "speak",
      id: "u5l3-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Excuse me, how do I get to the airport?",
      hint: "how do I get to soa como uma coisa só",
      explanation:
        "Se a transcrição escreveu “how do I get to” de outro jeito, compare só o fim: o airport precisa sair inteiro.",
    },
    {
      kind: "context",
      id: "u5l3-a11",
      prompt:
        "Você está no ponto de ônibus e perguntou ao motorista. Ouça a resposta e pergunte quanto tempo leva — em inglês.",
      context: "The museum? Take the number ten bus.",
      answer: [
        "how long does it take",
        "how long does it take to the museum",
        "how long does it take to get there",
        "how long does it take to get to the museum",
      ],
      explanation:
        "How long does it take? é a pergunta de tempo. O it é obrigatório: sem ele a frase não fica natural.",
    },
    {
      kind: "order",
      id: "u5l3-a12",
      prompt: "Coloque a conversa em ordem: comprar o bilhete e pegar o metrô.",
      bank: [
        "OK, one ticket, please. Which metro line do I take?",
        "Thanks a lot!",
        "Hi, how much is a ticket to the airport?",
        "Take the blue line and get off at the airport.",
        "It's five dollars.",
      ],
      answer: [
        "Hi, how much is a ticket to the airport?",
        "It's five dollars.",
        "OK, one ticket, please. Which metro line do I take?",
        "Take the blue line and get off at the airport.",
        "Thanks a lot!",
      ],
      hint: "primeiro o preço, depois a linha, depois o agradecimento",
      explanation:
        "A conversa começa pelo preço, fecha a compra com One ticket, please, pergunta a linha, recebe a direção e agradece.",
    },
  ],
  task: {
    title: "Planeje uma viagem em voz alta",
    body:
      "Pense no trajeto que você faz mais vezes — casa até o trabalho ou a escola. Diga em voz alta, sem ler, em quatro frases: como você vai (I go by…), onde você pega (I take the…), onde desce (I get off at…) e quanto tempo leva (It takes… minutes). Depois troque para on foot e refaça as quatro frases.",
  },
};

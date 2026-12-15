import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "Excuse me, where is the station?",
  subtitle: "Perguntar onde fica um lugar na rua",
  goal:
    "Chamar a atenção de alguém com educação, perguntar onde fica um lugar e entender se é perto ou longe.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "excuse me", translation: "com licença (para chamar atenção)" },
    { term: "where", translation: "onde" },
    { term: "station", translation: "estação" },
    { term: "street", translation: "rua" },
    { term: "near", translation: "perto" },
    { term: "far", translation: "longe" },
    { term: "map", translation: "mapa" },
    { term: "hotel", translation: "hotel" },
    { term: "bank", translation: "banco" },
    { term: "pharmacy", translation: "farmácia" },
    { term: "bus stop", translation: "ponto de ônibus" },
    { term: "here", translation: "aqui" },
    { term: "there", translation: "ali, lá" },
    {
      term: "I'm looking for",
      translation: "estou procurando",
      note: "I'm é I am; looking for vem junto",
    },
  ],
  notebook: [
    {
      heading: "Perguntar sem parecer grosseiro",
      body: [
        "Na rua, a pergunta começa por Excuse me. Sem isso, “Where is the station?” soa como cobrança, não como pedido de ajuda.",
        "Os três moldes que resolvem quase tudo: Where is…? (onde fica), Is there a… near here? (tem um… aqui perto) e I'm looking for… (estou procurando).",
        "Se a pessoa responde e você não entendeu, dá para pedir de novo: Sorry, can you repeat that?",
      ],
      table: {
        columns: ["português", "inglês"],
        rows: [
          ["Com licença, onde fica a estação?", "Excuse me, where is the station?"],
          ["Tem um banco aqui perto?", "Is there a bank near here?"],
          ["Estou procurando o hotel.", "I'm looking for the hotel."],
        ],
      },
    },
    {
      heading: "Perto, longe e as duas palavras de lugar",
      body: [
        "Para distância, o par é near (perto) e far (longe). “É perto?” é Is it near?; “é longe?” é Is it far?",
        "Near here quer dizer “aqui perto”. Far quase sempre vem com from: far from here (longe daqui).",
        "Here é onde você está; there é onde a coisa está. Por isso a resposta é “It's near” ou “It's far”, e não “It's near there”.",
      ],
      examples: [
        { en: "Excuse me, is there a pharmacy near here?", pt: "Com licença, tem uma farmácia aqui perto?" },
        { en: "Is it far? — No, it's near.", pt: "É longe? — Não, é perto." },
        { en: "I'm looking for the bus stop.", pt: "Estou procurando o ponto de ônibus." },
      ],
    },
    {
      heading: "o, a e o nome do lugar",
      body: [
        "Lugar que existe na cidade leva the: the station, the bank, the pharmacy. Em Is there a…? o lugar ainda é “um qualquer”, então usa a: Is there a hotel near here?",
        "Banco e hotel começam com som de consoante: a bank, a hotel. Estação e farmácia também: a station, a pharmacy.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u5l1-a1",
      prompt: "Excuse me, ___ is the station?",
      options: ["where", "what", "who"],
      answer: 0,
      explanation:
        "Where pergunta lugar. What pergunta o que é a coisa, e who pergunta quem é a pessoa.",
    },
    {
      kind: "build",
      id: "u5l1-a2",
      prompt: "Monte: “Com licença, onde fica o banco?”",
      bank: ["Excuse", "me", "where", "is", "the", "bank", "what"],
      answer: ["Excuse", "me", "where", "is", "the", "bank"],
      hint: "comece por Excuse me e use the",
      explanation:
        "Excuse me abre a pergunta; where is + the + lugar. O the aparece porque é o banco daquela rua, não um banco qualquer.",
    },
    {
      kind: "type",
      id: "u5l1-a3",
      prompt: "Complete: “___ me, is there a pharmacy near here?” (para chamar atenção)",
      answer: ["excuse"],
      explanation:
        "Excuse me é o que abre a conversa na rua. Sem ele, a pergunta soa como ordem.",
    },
    {
      kind: "choice",
      id: "u5l1-a4",
      prompt: "Is there a hotel ___ here?",
      options: ["near", "far", "next"],
      answer: 0,
      explanation:
        "Near here é “aqui perto”. Far precisa de from: far from here. E next pede to: next to.",
    },
    {
      kind: "build",
      id: "u5l1-a5",
      prompt: "Monte: “Estou procurando o hotel.”",
      bank: ["I'm", "looking", "for", "the", "hotel", "look"],
      answer: ["I'm", "looking", "for", "the", "hotel"],
      hint: "looking for = procurando",
      explanation:
        "I'm looking for + lugar. O for faz parte da expressão: não se diz “I'm looking the hotel”. I am looking for também está certo.",
    },
    {
      kind: "type",
      id: "u5l1-a6",
      prompt: "Traduza para o inglês: “Onde fica a farmácia?”",
      answer: ["where is the pharmacy", "where's the pharmacy"],
      explanation:
        "Where is the pharmacy? A contração where's vale igual e é o que mais se ouve na fala.",
    },
    {
      kind: "choice",
      id: "u5l1-a7",
      prompt: "“Is it far?” — “No, it's ___.”",
      options: ["near", "far", "far from"],
      answer: 0,
      explanation:
        "A pergunta é perto ou longe; a resposta curta é It's near. Far from precisa de um lugar depois: far from here.",
    },
    {
      kind: "build",
      id: "u5l1-a8",
      prompt: "Monte: “Tem um ponto de ônibus aqui perto?”",
      bank: ["Is", "there", "a", "bus", "stop", "near", "here", "are"],
      answer: ["Is", "there", "a", "bus", "stop", "near", "here"],
      hint: "pergunta no singular: is there",
      explanation:
        "Pergunta de existência com lugar no singular: Is there a…? O are só entra com plural: Are there any banks near here?",
    },
    {
      kind: "dictation",
      id: "u5l1-a9",
      prompt: "Ouça e escreva a pergunta inteira.",
      audio: "Excuse me, where is the station?",
      answer: [
        "excuse me where is the station",
        "excuse me where's the station",
      ],
      hint: "começa com Excuse me",
      explanation:
        "Excuse me abre, where is pede o lugar. Se você escreveu where's, também está certo: é a mesma pergunta na forma falada.",
    },
    {
      kind: "speak",
      id: "u5l1-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Excuse me, is there a bank near here?",
      hint: "junte is there e near here como se fossem uma palavra só",
      explanation:
        "Se a transcrição cortou o Excuse me, repita só “Excuse me” e depois a frase inteira. O começo é o que o microfone mais perde.",
    },
    {
      kind: "context",
      id: "u5l1-a11",
      prompt:
        "Você perguntou onde fica o ponto de ônibus. Ouça a resposta e agradeça em inglês.",
      context: "It's not far. It's on this street, near the bank.",
      answer: [
        "thank you very much",
        "thank you so much",
        "thanks a lot",
        "thanks very much",
        "thanks",
      ],
      explanation:
        "Thank you very much é o agradecimento completo; Thanks a lot também serve. Com o banco na resposta, você já sabe que o ponto é perto.",
    },
    {
      kind: "order",
      id: "u5l1-a12",
      prompt:
        "Coloque o diálogo em ordem: você pergunta e o morador responde.",
      bank: [
        "Thank you very much.",
        "It's near. It's five minutes from here.",
        "You're welcome.",
        "Excuse me, where is the bus stop?",
      ],
      answer: [
        "Excuse me, where is the bus stop?",
        "It's near. It's five minutes from here.",
        "Thank you very much.",
        "You're welcome.",
      ],
      hint: "a pergunta abre; o agradecimento fecha antes da despedida",
      explanation:
        "A conversa abre com Excuse me, segue com a resposta (“It's near…”), você agradece e a pessoa fecha com You're welcome.",
    },
  ],
  task: {
    title: "Pergunte o caminho em voz alta",
    body:
      "Escolha três lugares de verdade perto de você — banco, farmácia, ponto de ônibus — e pergunte o caminho em voz alta, sem ler, sempre com Excuse me no começo. Depois responda a si mesmo com “It's near” ou “It's far. It's ten minutes from here”, mudando só o lugar.",
  },
};

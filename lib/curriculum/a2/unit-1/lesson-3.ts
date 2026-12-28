import type { Lesson } from "@/lib/curriculum/types";

export const lesson3: Lesson = {
  slug: "licao-3",
  number: 3,
  title: "First, then, after that",
  subtitle: "Contar uma história em ordem, do começo ao fim",
  goal:
    "Contar o que aconteceu em ordem: usar was e were, verbos regulares e irregulares, did para perguntar e conectores como first, then, after that e finally.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escrita", "fala"],
  newWords: [
    { term: "first", translation: "primeiro", note: "abre a sequência" },
    { term: "then", translation: "depois, então" },
    { term: "after that", translation: "depois disso" },
    { term: "later", translation: "mais tarde" },
    { term: "finally", translation: "finalmente", note: "fecha a história" },
    { term: "woke up", translation: "acordou", note: "wake up → woke up" },
    { term: "forgot", translation: "esqueceu", note: "forget → forgot" },
    { term: "missed", translation: "perdeu (o ônibus, a aula)", note: "miss + ed" },
    { term: "late", translation: "tarde, atrasado" },
    { term: "rested", translation: "descansou", note: "rest + ed" },
  ],
  notebook: [
    {
      heading: "Conectores que põem ordem",
      body: [
        "Para contar uma história, os conectores dizem ao ouvinte o que veio antes e o que veio depois. First abre, then e after that continuam, finally fecha.",
        "No começo da frase, eles costumam vir seguidos de vírgula: First, I woke up late. Then, I missed the bus. After that, I arrived late.",
        "Later também serve para pular um tempo: Later, we went home. O verbo continua no passado em todas as frases da história.",
      ],
      table: {
        columns: ["conector", "o que faz", "exemplo"],
        rows: [
          ["First", "começa a história", "First, I woke up late."],
          ["Then", "diz o próximo passo", "Then, I missed the bus."],
          ["After that", "continua a sequência", "After that, I arrived late."],
          ["Finally", "fecha a história", "Finally, I went home."],
        ],
      },
    },
    {
      heading: "Juntando frases com because, so e but",
      body: [
        "because dá o motivo: I stayed at home because I was tired. (fiquei em casa porque estava cansado)",
        "so dá a consequência: I was tired, so I stayed at home. (estava cansado, então fiquei em casa)",
        "but marca o contraste: It was late, but we went out. (era tarde, mas saímos)",
      ],
      examples: [
        { en: "I didn't buy the ticket because it was expensive.", pt: "Não comprei o ingresso porque era caro." },
        { en: "It was raining, so we stayed at home.", pt: "Estava chovendo, então ficamos em casa." },
        { en: "The day was hard, but it was a good day.", pt: "O dia foi difícil, mas foi um bom dia." },
      ],
    },
    {
      heading: "Uma história em cinco passos",
      body: [
        "Uma história curta tem começo, dois ou três acontecimentos e um fim. Em cada frase, um verbo no passado: was ou were para estados, verbos comuns com -ed ou irregulares para ações.",
        "Use os conectores para ligar as frases e feche com uma reação ou um sentimento: Finally, I went home and rested. It was a long day, but I was happy.",
        "Não misture presente e passado na mesma história: I woke up late. Then, I missed the bus. — não “Then, I miss the bus”.",
      ],
      examples: [
        { en: "First, I woke up late. Then, I missed the bus.", pt: "Primeiro, acordei tarde. Depois, perdi o ônibus." },
        { en: "After that, I had a meeting and forgot my notebook.", pt: "Depois disso, tive uma reunião e esqueci o caderno." },
        { en: "Finally, I went home, rested and watched a movie.", pt: "Finalmente, fui para casa, descansei e assisti a um filme." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u1l3-a1",
      prompt: "“___ I woke up early. After that, I went running.” — qual conector abre a sequência?",
      options: ["First,", "Finally,", "Because"],
      answer: 0,
      explanation:
        "First abre a sequência (primeiro). Finally fecharia a história, e because daria um motivo.",
    },
    {
      kind: "build",
      id: "a2u1l3-a2",
      prompt: "Monte: “Primeiro, eu tomei café e depois fui trabalhar.”",
      bank: ["First", "I", "had", "breakfast", "and", "then", "I", "went", "to", "work", "go"],
      answer: ["First", "I", "had", "breakfast", "and", "then", "I", "went", "to", "work"],
      hint: "first e then marcam a ordem; have → had, go → went",
      explanation:
        "First I had breakfast and then I went to work. First abre, then continua; had e went estão no passado.",
    },
    {
      kind: "type",
      id: "a2u1l3-a3",
      prompt: "Complete: “We were tired, ___ we stayed at home.” (então)",
      answer: ["so"],
      explanation:
        "So liga a consequência: estavam cansados, então ficaram em casa.",
    },
    {
      kind: "choice",
      id: "a2u1l3-a4",
      prompt: "I didn't buy the ticket ___ it was very expensive.",
      options: ["because", "so", "but"],
      answer: 0,
      explanation:
        "Because introduz o motivo: não comprei o ingresso porque era muito caro. So daria consequência e but, contraste.",
    },
    {
      kind: "build",
      id: "a2u1l3-a5",
      prompt: "Monte: “Depois disso, nós fomos para o hotel.”",
      bank: ["After", "that", "we", "went", "to", "the", "hotel", "go"],
      answer: ["After", "that", "we", "went", "to", "the", "hotel"],
      hint: "after that = depois disso; go → went",
      explanation:
        "After that we went to the hotel. After that continua a história e go vira went no passado.",
    },
    {
      kind: "type",
      id: "a2u1l3-a6",
      prompt: "Traduza para o inglês: “Finalmente, nós chegamos em casa.”",
      answer: ["finally we arrived home"],
      explanation:
        "Finally we arrived home. Finally fecha a história; arrive é regular: arrived.",
    },
    {
      kind: "choice",
      id: "a2u1l3-a7",
      prompt: "It was late, ___ we didn't go out.",
      options: ["so", "because", "first"],
      answer: 0,
      explanation:
        "So marca a consequência: era tarde, então não saímos. Because daria o motivo depois.",
    },
    {
      kind: "type",
      id: "a2u1l3-a8",
      prompt: "Complete: “First we saw the museum. ___, we visited the park.” (Depois)",
      answer: ["then", "after that", "later"],
      explanation:
        "Then, after that e later continuam a sequência; todos funcionam aqui e pedem vírgula depois.",
    },
    {
      kind: "dictation",
      id: "a2u1l3-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "After that, we had dinner at a small restaurant.",
      answer: ["after that we had dinner at a small restaurant"],
      hint: "after that abre a frase; had é o passado de have",
      explanation:
        "After that we had dinner at a small restaurant. After that continua a sequência e had está no passado.",
    },
    {
      kind: "speak",
      id: "a2u1l3-a10",
      prompt: "Fale a frase no microfone.",
      audio: "First I went to the market, then I went home.",
      hint: "first e then marcam a ordem; went aparece duas vezes",
      explanation:
        "Se o microfone perdeu o then, repita só “then I went home” e depois a frase inteira. Os dois went precisam sair.",
    },
    {
      kind: "context",
      id: "a2u1l3-a11",
      prompt: "Responda em contexto: você foi para casa depois da reunião. Escreva a resposta completa.",
      context: "Where did you go after the meeting?",
      answer: ["i went home", "i went home after the meeting"],
      hint: "a pergunta usa did + go; a resposta usa went",
      explanation:
        "I went home (after the meeting). A pergunta tem did + go, mas na resposta afirmativa o verbo volta ao passado: went.",
    },
    {
      kind: "narrative",
      id: "a2u1l3-a12",
      prompt: "Escreva uma história de cinco frases sobre um dia em que tudo deu errado. Use First, Then, After that e Finally.",
      scene: "As palavras entre parênteses são um guia. As frases juntas contam o dia em ordem, e cada linha é corrigida na hora.",
      explanation: "A história fica em ordem com conectores no começo (First, Then, After that, Finally) e verbos no passado: woke up, missed, arrived, forgot, went, rested. O passado simples não muda de pessoa.",
      lines: [
        { cue: "Primeiro, eu acordei tarde.", hint: "first / I / wake up → woke up / late", answer: ["First I woke up late.", "First, I woke up late."] },
        { cue: "Depois, eu perdi o ônibus.", hint: "then / I / miss → missed / the bus", answer: ["Then I missed the bus.", "Then, I missed the bus."] },
        { cue: "Depois disso, eu cheguei atrasado ao trabalho.", hint: "after that / I / arrive → arrived / late / at work", answer: ["After that I arrived late at work.", "After that, I arrived late at work."] },
        { cue: "À tarde, eu esqueci uma reunião importante.", hint: "in the afternoon / I / forget → forgot / an important meeting", answer: ["In the afternoon I forgot an important meeting.", "I forgot an important meeting in the afternoon."] },
        { cue: "Finalmente, eu fui para casa e descansei.", hint: "finally / I / go → went / home / and / rest → rested", answer: ["Finally I went home and rested.", "Finally, I went home and rested."] },
      ],
    },
  ],
  task: {
    title: "Conte o dia em voz alta",
    body: "Conte a história do dia difícil sem ler, usando First, Then, After that e Finally. Depois mude uma coisa da história: o dia deu certo. Conte de novo em cinco frases, agora com um final feliz (Finally, I went home and rested — it was a good day).",
  },
};

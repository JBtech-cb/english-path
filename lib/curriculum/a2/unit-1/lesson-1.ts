import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "I worked, I went",
  subtitle: "O passado simples: verbos regulares com -ed e os irregulares mais comuns",
  goal:
    "Contar o que você fez ontem e no fim de semana com o passado simples: verbos regulares com -ed e irregulares como went, saw, ate, had e bought.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "escrita"],
  newWords: [
    { term: "worked", translation: "trabalhou", note: "work + ed" },
    { term: "studied", translation: "estudou", note: "study → studied: o y vira i" },
    { term: "watched", translation: "assistiu, olhou", note: "watch + ed" },
    { term: "traveled", translation: "viajou", note: "travel + ed; no Reino Unido, travelled" },
    { term: "went", translation: "foi", note: "go → went" },
    { term: "saw", translation: "viu", note: "see → saw" },
    { term: "ate", translation: "comeu", note: "eat → ate" },
    { term: "had", translation: "teve, tomou, comeu", note: "have → had" },
    { term: "bought", translation: "comprou", note: "buy → bought" },
    { term: "made", translation: "fez", note: "make → made" },
    { term: "last month", translation: "mês passado" },
    { term: "two days ago", translation: "dois dias atrás" },
  ],
  notebook: [
    {
      heading: "Verbos regulares: -ed",
      body: [
        "Para contar o que aconteceu no passado, muitos verbos só ganham -ed no fim. A forma é a mesma para todas as pessoas: I worked, she worked, they worked.",
        "Se o verbo termina em consoante + y, o y vira i antes do -ed: study → studied. Se termina em e, só entra o d: live → lived.",
        "O tempo da frase costuma vir no fim, sem preposição: yesterday, last night, last weekend, last month, two days ago.",
      ],
      table: {
        columns: ["presente", "passado", "exemplo"],
        rows: [
          ["work", "worked", "I worked from home yesterday."],
          ["study", "studied", "She studied for the test last night."],
          ["watch", "watched", "We watched a movie last weekend."],
          ["live", "lived", "They lived in Rio two years ago."],
        ],
      },
    },
    {
      heading: "Irregulares que aparecem todo dia",
      body: [
        "Os verbos mais usados não seguem o -ed: eles mudam de forma. Não se diz “goed” nem “buyed” — o passado é went e bought.",
        "O jeito mais rápido de aprender é decorar a frase inteira: went to work, saw a movie, had coffee, bought bread.",
        "O verbo não muda com o sujeito: I went, she went, we went. O que muda é só o tempo da frase.",
      ],
      table: {
        columns: ["presente", "passado", "exemplo"],
        rows: [
          ["go", "went", "I went to the market yesterday."],
          ["see", "saw", "We saw a great movie."],
          ["eat", "ate", "They ate pizza for dinner."],
          ["have", "had", "I had a meeting at nine."],
          ["buy", "bought", "She bought bread."],
          ["make", "made", "He made dinner last night."],
        ],
      },
    },
    {
      heading: "Quando aconteceu: yesterday, last, ago",
      body: [
        "yesterday, last night, last weekend e last month ficam no fim da frase, sem preposição: I worked from home yesterday.",
        "last vem antes da palavra de tempo: last night, last weekend, last month. Não se usa “the last month” para “mês passado”.",
        "ago vem depois do tempo: two days ago, ten minutes ago. Fica sempre no fim: We traveled to Salvador last month.",
      ],
      examples: [
        { en: "I went to the park on Sunday.", pt: "Eu fui ao parque no domingo." },
        { en: "She studied for the test last night.", pt: "Ela estudou para a prova ontem à noite." },
        { en: "We ate pizza and watched a movie.", pt: "Nós comemos pizza e assistimos a um filme." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u1l1-a1",
      prompt: "I ___ late yesterday.",
      options: ["worked", "work", "working"],
      answer: 0,
      explanation:
        "Com yesterday, o verbo vai para o passado: worked. Work e working não marcam o passado.",
    },
    {
      kind: "type",
      id: "a2u1l1-a2",
      prompt: "Complete: “She ___ for the test last night.” (study)",
      answer: ["studied"],
      explanation:
        "Study termina em consoante + y: o y vira i e entra -ed. She studied for the test last night.",
    },
    {
      kind: "build",
      id: "a2u1l1-a3",
      prompt: "Monte: “Eu fui ao mercado ontem.”",
      bank: ["I", "went", "to", "the", "market", "yesterday", "go"],
      answer: ["I", "went", "to", "the", "market", "yesterday"],
      hint: "go vira went no passado",
      explanation:
        "I went to the market yesterday. Go é irregular: no passado vira went, sem -ed.",
    },
    {
      kind: "choice",
      id: "a2u1l1-a4",
      prompt: "We ___ a great movie last weekend.",
      options: ["saw", "see", "seed"],
      answer: 0,
      explanation:
        "See é irregular: no passado vira saw. Last weekend já mostra que a frase está no passado.",
    },
    {
      kind: "type",
      id: "a2u1l1-a5",
      prompt:
        "Traduza para o inglês: “Ela comprou pão.” (use bought na resposta)",
      answer: ["she bought bread", "she bought some bread"],
      explanation:
        "She bought bread. Buy é irregular: no passado vira bought. O verbo não leva -ed.",
    },
    {
      kind: "build",
      id: "a2u1l1-a6",
      prompt: "Monte: “Eles comeram pizza no jantar.”",
      bank: ["They", "ate", "pizza", "for", "dinner", "eat"],
      answer: ["They", "ate", "pizza", "for", "dinner"],
      hint: "eat vira ate",
      explanation:
        "They ate pizza for dinner. Eat é irregular: no passado vira ate. They não muda o verbo.",
    },
    {
      kind: "choice",
      id: "a2u1l1-a7",
      prompt: "I ___ a meeting at nine.",
      options: ["had", "haved", "have"],
      answer: 0,
      explanation:
        "Have é irregular: no passado vira had. Have é presente e haved não existe.",
    },
    {
      kind: "type",
      id: "a2u1l1-a8",
      prompt:
        "Complete: “We ___ to Salvador last month.” (travel)",
      answer: ["traveled", "travelled"],
      explanation:
        "Travel é regular: traveled. No Reino Unido, escreve-se travelled, com dois l.",
    },
    {
      kind: "dictation",
      id: "a2u1l1-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I worked from home yesterday.",
      answer: ["i worked from home yesterday"],
      hint: "worked termina com -ed; yesterday fecha a frase",
      explanation:
        "I worked from home yesterday. Work é regular, então ganha -ed, e yesterday fica no fim.",
    },
    {
      kind: "speak",
      id: "a2u1l1-a10",
      prompt: "Fale a frase no microfone.",
      audio: "I went to the park on Sunday.",
      hint: "went sai como uma palavra só",
      explanation:
        "Se o microfone perdeu o on Sunday, repita só “on Sunday” e depois a frase inteira. Went não leva -ed.",
    },
    {
      kind: "order",
      id: "a2u1l1-a11",
      prompt:
        "Coloque a conversa em ordem: alguém pergunta o que você fez ontem.",
      bank: ["I watched a movie and studied English.", "Oh, nice! And what did you do at night?", "What did you do yesterday?", "I stayed at home and worked."],
      answer: ["What did you do yesterday?", "I stayed at home and worked.", "Oh, nice! And what did you do at night?", "I watched a movie and studied English."],
      hint: "a pergunta abre; a resposta sobre o dia vem antes da pergunta sobre a noite",
      explanation:
        "A conversa abre com What did you do yesterday?, segue com a resposta do dia, depois pergunta o que foi feito à noite e ouve a resposta com watched e studied.",
    },
    {
      kind: "narrative",
      id: "a2u1l1-a12",
      prompt:
        "Escreva uma história de cinco frases sobre o seu último sábado. As palavras entre parênteses são um guia.",
      scene:
        "Use uma frase em cada linha. As frases juntas contam o que você fez de manhã, à tarde e à noite — e cada linha é corrigida na hora.",
      explanation:
        "No passado simples, os regulares levam -ed (watched, studied) e os irregulares mudam (went, bought, had). O tempo fica no fim da frase: in the morning, in the afternoon, at night.",
      lines: [
        { cue: "Eu fui ao mercado de manhã.", hint: "I / go → went / to the market / in the morning", answer: ["I went to the market in the morning.", "In the morning I went to the market."] },
        { cue: "Eu comprei pão e leite.", hint: "I / buy → bought / bread and milk", answer: ["I bought bread and milk.", "I bought some bread and milk."] },
        { cue: "Depois, eu tomei café com a minha irmã.", hint: "then / I / have → had / coffee / with my sister", answer: ["Then I had coffee with my sister.", "After that I had coffee with my sister."] },
        { cue: "À tarde, nós assistimos a um filme.", hint: "in the afternoon / we / watch → watched / a movie", answer: ["In the afternoon we watched a movie.", "We watched a movie in the afternoon."] },
        { cue: "À noite, eu vi TV e fui dormir cedo.", hint: "at night / I / watch TV → watched TV / and / go → went / to bed early", answer: ["At night I watched TV and went to bed early.", "I watched TV and went to bed early at night."] },
      ],
    },
  ],
  task: {
    title: "Conte seu último sábado em cinco frases",
    body:
      "Diga em voz alta a história que você acabou de escrever, sem ler. Use os tempos em ordem: in the morning, then, in the afternoon, at night. Depois conte de novo em vinte segundos, olhando só para as palavras-chave — não para as frases inteiras.",
  },
};

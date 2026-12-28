import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "I didn't go, did you?",
  subtitle: "Negar e perguntar no passado com did",
  goal:
    "Negar e perguntar no passado com did: dizer o que você não fez, perguntar o que a outra pessoa fez e responder curto com did ou didn't.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala"],
  newWords: [
    { term: "did", translation: "auxiliar do passado em perguntas", note: "Did you work…?" },
    { term: "didn't", translation: "não (passado)", note: "did not; vale para todas as pessoas" },
    { term: "go out", translation: "sair (de casa)" },
    { term: "stay", translation: "ficar", note: "stay → stayed" },
    { term: "wait", translation: "esperar", note: "wait → waited" },
    { term: "answer", translation: "responder", note: "answer → answered" },
    { term: "ask", translation: "perguntar, pedir", note: "ask → asked" },
    { term: "finish", translation: "terminar", note: "finish → finished" },
    { term: "enjoy", translation: "aproveitar, curtir", note: "enjoy → enjoyed" },
    { term: "arrive", translation: "chegar", note: "arrive → arrived" },
  ],
  notebook: [
    {
      heading: "Negativa: didn't + verbo na base",
      body: [
        "Para negar no passado, use didn't antes do verbo. O verbo volta à forma base: não leva -ed e não muda de forma.",
        "I didn't go. She didn't eat. He didn't work. didn't vale para todas as pessoas — não existe “didn't goes”.",
        "Atenção ao erro mais comum: depois de didn't, use o verbo base. “I didn't went” está errado; o certo é I didn't go.",
      ],
      table: {
        columns: ["afirmativa", "negativa"],
        rows: [
          ["I worked.", "I didn't work."],
          ["She saw the movie.", "She didn't see the movie."],
          ["We ate at home.", "We didn't eat at home."],
          ["They went out.", "They didn't go out."],
        ],
      },
    },
    {
      heading: "Pergunta: did na frente do sujeito",
      body: [
        "Na pergunta, did vem antes do sujeito e o verbo fica na base: Did you work yesterday? Did she see the movie?",
        "A resposta curta usa só did ou didn't, sem repetir o verbo: Yes, I did. / No, I didn't. / Yes, she did. / No, she didn't.",
        "Na pergunta também não entra -ed nem irregular: “Did you went?” está errado. O certo é Did you go?",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "You worked from home."],
          ["negativa", "You didn't work from home."],
          ["pergunta", "Did you work from home?"],
          ["respostas curtas", "Yes, I did. / No, I didn't."],
        ],
      },
    },
    {
      heading: "Perguntas com what, where e when",
      body: [
        "A palavra de pergunta vem antes de did: What did you do? Where did you go? When did she arrive?",
        "O verbo continua na base: What did you do? (não “What did you did?”). Where did you go? (não “Where did you went?”).",
        "Para responder, devolva o verbo no passado: I went to the beach. She arrived at nine.",
      ],
      examples: [
        { en: "Did you go out last night? — No, I didn't. I stayed at home.", pt: "Você saiu ontem à noite? — Não. Fiquei em casa." },
        { en: "What did you do on Sunday? — I studied English.", pt: "O que você fez no domingo? — Estudei inglês." },
        { en: "She didn't like the movie, but she enjoyed the dinner.", pt: "Ela não gostou do filme, mas curtiu o jantar." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u1l2-a1",
      prompt: "I ___ go to work yesterday.",
      options: ["didn't", "don't", "wasn't"],
      answer: 0,
      explanation:
        "Negativa do passado com verbo comum: didn't + verbo base (go). Don't é presente e wasn't é de to be.",
    },
    {
      kind: "type",
      id: "a2u1l2-a2",
      prompt: "Complete: “She ___ the movie last night.” (not / see)",
      answer: ["didn't see", "did not see"],
      explanation:
        "Depois de didn't, o verbo volta à forma base: see, não saw. E nada de -ed em did: didn't see.",
    },
    {
      kind: "build",
      id: "a2u1l2-a3",
      prompt: "Monte: “Eu não comi carne ontem.”",
      bank: ["I", "didn't", "eat", "meat", "yesterday", "ate"],
      answer: ["I", "didn't", "eat", "meat", "yesterday"],
      hint: "depois de didn't, eat fica na base",
      explanation:
        "I didn't eat meat yesterday. Depois de didn't, o verbo fica na base (eat), não no passado (ate).",
    },
    {
      kind: "choice",
      id: "a2u1l2-a4",
      prompt: "“___ you go out last night?” — “Yes, I did.”",
      options: ["Did", "Do", "Were"],
      answer: 0,
      explanation:
        "Pergunta no passado com verbo comum começa com Did: Did you go out…? O verbo go fica na base.",
    },
    {
      kind: "type",
      id: "a2u1l2-a5",
      prompt: "Complete: “What ___ you do on Sunday?”",
      answer: ["did"],
      explanation:
        "What did you do…? O did marca o passado e o verbo fica na base (do).",
    },
    {
      kind: "build",
      id: "a2u1l2-a6",
      prompt: "Monte: “Onde você foi no domingo?”",
      bank: ["Where", "did", "you", "go", "on", "Sunday", "went"],
      answer: ["Where", "did", "you", "go", "on", "Sunday"],
      hint: "Where + did + you + verbo base",
      explanation:
        "Where did you go on Sunday? O did marca o passado, então o verbo fica na base (go), não em went.",
    },
    {
      kind: "choice",
      id: "a2u1l2-a7",
      prompt: "“Did she like the party?” — “No, she ___.”",
      options: ["didn't", "doesn't", "wasn't"],
      answer: 0,
      explanation:
        "A pergunta começa com Did, então a resposta curta negativa usa didn't: No, she didn't.",
    },
    {
      kind: "type",
      id: "a2u1l2-a8",
      prompt: "Traduza para o inglês: “Eles não foram à festa.”",
      answer: ["they didn't go to the party", "they did not go to the party"],
      explanation:
        "They didn't go to the party. Negativa com didn't + go (forma base), não went.",
    },
    {
      kind: "dictation",
      id: "a2u1l2-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Did you work from home yesterday?",
      answer: ["did you work from home yesterday"],
      hint: "Did abre a pergunta; work fica na base",
      explanation:
        "Did you work from home yesterday? Did marca o passado e work fica na forma base.",
    },
    {
      kind: "speak",
      id: "a2u1l2-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "What did you do last weekend?",
      hint: "did you soa como uma palavra só",
      explanation:
        "Se o microfone perdeu o last weekend, repita só “last weekend” e depois a pergunta inteira. O did precisa sair antes de you.",
    },
    {
      kind: "order",
      id: "a2u1l2-a11",
      prompt:
        "Coloque a conversa em ordem: você pergunta o que a outra pessoa fez no fim de semana.",
      bank: ["No, I didn't. I was very tired.", "I stayed at home and studied.", "Did you go out on Sunday?", "What did you do last weekend?", "That's fair. I watched a lot of movies."],
      answer: ["What did you do last weekend?", "I stayed at home and studied.", "Did you go out on Sunday?", "No, I didn't. I was very tired.", "That's fair. I watched a lot of movies."],
      hint: "a pergunta abre; a resposta curta negativa vem depois da pergunta sobre domingo",
      explanation:
        "A conversa abre com What did you do…?, segue com a resposta, pergunta Did you go out…?, recebe a resposta curta negativa e fecha com a reação.",
    },
    {
      kind: "narrative",
      id: "a2u1l2-a12",
      prompt:
        "Escreva cinco frases sobre o seu último domingo, incluindo uma coisa que você não fez.",
      scene:
        "As palavras entre parênteses são um guia. Cada linha é corrigida na hora: na afirmativa, o verbo vai para o passado; na negativa, use didn't + verbo base.",
      explanation:
        "Revise cada frase: na afirmativa, o verbo vai para o passado (stayed, had, watched, studied); na negativa, didn't + verbo base (didn't go out). Não se usa -ed depois de didn't.",
      lines: [
        { cue: "No domingo de manhã, eu fiquei em casa.", hint: "on Sunday morning / I / stay → stayed / at home", answer: ["On Sunday morning I stayed at home.", "I stayed at home on Sunday morning."] },
        { cue: "Eu não saí com os meus amigos.", hint: "I / not go out → didn't go out / with my friends", answer: ["I didn't go out with my friends.", "I did not go out with my friends."] },
        { cue: "Eu almocei com a minha família.", hint: "I / have → had / lunch / with my family", answer: ["I had lunch with my family.", "I had lunch with my family on Sunday."] },
        { cue: "À tarde, eu assisti a um jogo de futebol.", hint: "in the afternoon / I / watch → watched / a football game", answer: ["In the afternoon I watched a football game.", "I watched a football game in the afternoon."] },
        { cue: "À noite, eu estudei para uma prova de inglês.", hint: "at night / I / study → studied / for an English test", answer: ["At night I studied for an English test.", "I studied for an English test at night."] },
      ],
    },
  ],
  task: {
    title: "Pergunte e responda sobre o domingo",
    body:
      "Faça três perguntas em voz alta sobre o domingo de alguém: What did you do…? Did you go…? Where did you…? Depois responda cada uma como se fosse com você — uma resposta afirmativa e uma negativa com didn't. Use a história que você escreveu como base.",
  },
};

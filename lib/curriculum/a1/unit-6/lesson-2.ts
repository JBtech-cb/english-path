import type { Lesson } from "@/lib/curriculum/types";

export const lesson2: Lesson = {
  slug: "licao-2",
  number: 2,
  title: "I'm going to study tonight",
  subtitle: "Falar de planos com going to",
  goal:
    "Contar o que você vai fazer: I'm going to + verbo, negar com I'm not going to, perguntar Are you going to…? e marcar o tempo com tonight, tomorrow, next week e this weekend.",
  minutes: 14,
  skills: ["gramatica", "vocabulario", "escuta", "fala", "leitura"],
  newWords: [
    { term: "going to", translation: "vai (plano para o futuro)" },
    { term: "plan", translation: "plano" },
    { term: "tonight", translation: "hoje à noite" },
    { term: "tomorrow", translation: "amanhã" },
    { term: "next week", translation: "semana que vem" },
    { term: "next weekend", translation: "fim de semana que vem" },
    { term: "this weekend", translation: "neste fim de semana" },
    { term: "travel", translation: "viajar" },
    { term: "visit", translation: "visitar" },
    { term: "call", translation: "ligar (para alguém)" },
    { term: "stay", translation: "ficar" },
    { term: "weekend", translation: "fim de semana" },
  ],
  notebook: [
    {
      heading: "going to é o plano",
      body: [
        "Para falar de um plano, o inglês usa o verbo be + going to + o verbo da ação: I'm going to study tonight. She's going to travel next week. They're going to visit the museum.",
        "O be muda com o sujeito (am, is, are), mas going to fica sempre igual.",
        "Depois de to, o verbo fica na forma base: going to study, going to buy, going to stay. Nunca “going to studying”.",
      ],
      table: {
        columns: ["sujeito", "forma", "exemplo"],
        rows: [
          ["I", "am going to", "I'm going to call you tomorrow."],
          ["he / she / it", "is going to", "She's going to visit her sister."],
          ["you / we / they", "are going to", "They're going to travel next week."],
        ],
      },
    },
    {
      heading: "negar e perguntar com going to",
      body: [
        "Na negativa, o not entra no be: I'm not going to work tomorrow. She isn't going to travel. They aren't going to stay.",
        "Na pergunta, o be vai na frente do sujeito: Are you going to work tomorrow? Is she going to travel?",
        "Para perguntar o plano inteiro, comece por What: What are you going to do this weekend? A resposta curta é Yes, I am. / No, I'm not.",
      ],
      table: {
        columns: ["forma", "exemplo"],
        rows: [
          ["afirmativa", "I'm going to study tonight."],
          ["negativa", "I'm not going to study tonight."],
          ["pergunta", "Are you going to study tonight?"],
          ["resposta curta", "Yes, I am. / No, I'm not."],
        ],
      },
    },
    {
      heading: "quando: tonight, tomorrow, next, this",
      body: [
        "O tempo do plano vai no fim da frase, sem preposição: I'm going to study tonight. We're going to travel next week.",
        "next e this vêm antes da palavra: next week, next weekend, this weekend. Não se diz “in next week”.",
        "Para “hoje à noite” é tonight, uma palavra só; tomorrow é “amanhã”. Nenhum dos dois leva at, in ou on.",
      ],
      examples: [
        { en: "What are you going to do tomorrow?", pt: "O que você vai fazer amanhã?" },
        { en: "I'm not going to work this weekend.", pt: "Eu não vou trabalhar neste fim de semana." },
        { en: "Are you going to visit the museum next week?", pt: "Você vai visitar o museu na semana que vem?" },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "u6l2-a1",
      prompt: "I'm going to ___ the museum tomorrow.",
      options: ["visit", "visiting", "visits"],
      answer: 0,
      explanation:
        "Depois de going to, o verbo fica na forma base: going to visit. Visiting e visits não entram nessa estrutura.",
    },
    {
      kind: "build",
      id: "u6l2-a2",
      prompt: "Monte: “Eu vou estudar hoje à noite.”",
      bank: ["I'm", "going", "to", "study", "tonight", "go"],
      answer: ["I'm", "going", "to", "study", "tonight"],
      hint: "I'm going to + verbo",
      explanation:
        "I'm going to study tonight. O be (I'm) abre o plano, going to vem em seguida e o verbo fica no fim da forma base.",
    },
    {
      kind: "type",
      id: "u6l2-a3",
      prompt: "Complete: “She ___ going to travel next week.” (vai)",
      answer: ["is"],
      explanation:
        "She leva is: She is (She's) going to travel. O be é o que muda com o sujeito; going to fica igual.",
    },
    {
      kind: "choice",
      id: "u6l2-a4",
      prompt: "___ you going to work tomorrow?",
      options: ["Are", "Is", "Do"],
      answer: 0,
      explanation:
        "Na pergunta com going to, o be vai na frente do sujeito: Are you going to…? Is seria para he, she ou it, e Do não entra com going to.",
    },
    {
      kind: "build",
      id: "u6l2-a5",
      prompt: "Monte: “Eles vão visitar o museu neste fim de semana.”",
      bank: ["They're", "going", "to", "visit", "the", "museum", "this", "weekend", "next"],
      answer: ["They're", "going", "to", "visit", "the", "museum", "this", "weekend"],
      hint: "they're = they are; este fim de semana é this weekend",
      explanation:
        "They're going to visit the museum this weekend. They pede are (They're), e “neste” é this, não next.",
    },
    {
      kind: "type",
      id: "u6l2-a6",
      prompt: "Traduza para o inglês: “Eu não vou trabalhar amanhã.”",
      answer: ["i'm not going to work tomorrow", "i am not going to work tomorrow"],
      explanation:
        "A negativa entra no be: I'm not going to work tomorrow. Não se diz “I don't going to”.",
    },
    {
      kind: "choice",
      id: "u6l2-a7",
      prompt: "“What ___ you going to do this weekend?”",
      options: ["are", "do", "is"],
      answer: 0,
      explanation:
        "What are you going to do…? O verbo da pergunta é o be (are), que passa na frente de you. O do é o último verbo da frase.",
    },
    {
      kind: "build",
      id: "u6l2-a8",
      prompt: "Monte: “Você vai viajar na semana que vem?”",
      bank: ["Are", "you", "going", "to", "travel", "next", "week", "do"],
      answer: ["Are", "you", "going", "to", "travel", "next", "week"],
      hint: "pergunta: Are you going to…?",
      explanation:
        "Are you going to travel next week? A pergunta começa pelo be (Are), e next week fica no fim, sem preposição.",
    },
    {
      kind: "dictation",
      id: "u6l2-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I'm going to call you tomorrow.",
      answer: ["i'm going to call you tomorrow", "i am going to call you tomorrow"],
      hint: "I'm going to sai quase colado",
      explanation:
        "I'm going to call you tomorrow. O going to marca o plano, call é o verbo principal e tomorrow fecha.",
    },
    {
      kind: "speak",
      id: "u6l2-a10",
      prompt: "Fale a frase no microfone.",
      audio: "We're going to stay at home this weekend.",
      hint: "we're going to: junte as três",
      explanation:
        "Se o microfone perdeu o this weekend, repita só “this weekend” e depois a frase inteira. O stay precisa sair na forma base.",
    },
    {
      kind: "transform",
      id: "u6l2-a11",
      prompt: "Transforme a frase para a pergunta.",
      source: "They are going to travel next week.",
      target: "question",
      answer: ["are they going to travel next week"],
      hint: "na pergunta, o are passa na frente de they",
      explanation:
        "Na pergunta, o be (are) vai para a frente do sujeito: Are they going to travel next week? O resto não muda.",
    },
    {
      kind: "order",
      id: "u6l2-a12",
      prompt:
        "Coloque o diálogo em ordem: você pergunta o que a pessoa vai fazer no fim de semana.",
      bank: [
        "What are you going to do?",
        "Nice! See you next week.",
        "Are you going to work this weekend?",
        "I'm going to watch TV and study a little.",
        "No, I'm not. I'm going to stay at home.",
      ],
      answer: [
        "Are you going to work this weekend?",
        "No, I'm not. I'm going to stay at home.",
        "What are you going to do?",
        "I'm going to watch TV and study a little.",
        "Nice! See you next week.",
      ],
      hint: "a pergunta Are you abre; What…? pede o plano",
      explanation:
        "A conversa abre com a pergunta de sim ou não, segue com a negativa e o plano, depois What are you going to do? pede o detalhe e fecha com a despedida.",
    },
  ],
  task: {
    title: "Seus planos em voz alta",
    body:
      "Fale sozinho, sem ler, quatro frases sobre este fim de semana: dois planos (I'm going to…), uma negativa (I'm not going to…) e uma pergunta para alguém (Are you going to…?). Depois troque this weekend por next week e repita as quatro frases.",
  },
};

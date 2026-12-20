import type { WorkMission } from "./types";

export const introduce: WorkMission = {
  slug: "apresentar",
  number: 1,
  title: "Let me introduce myself",
  subtitle: "Se apresentar no trabalho: quem você é, o que faz e como falar com você",
  goal:
    "Se apresentar em uma conversa curta ou por mensagem: dizer nome, cargo, empresa, o que você faz, sua experiência e como as pessoas podem falar com você.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala", "escrita"],
  place: "apresentação",
  canDo: "me apresentar no trabalho e dizer o que eu faço.",
  newWords: [
    { term: "I work as…", translation: "eu trabalho como…" },
    { term: "I work at…", translation: "eu trabalho na/em…" },
    { term: "I'm responsible for…", translation: "eu sou responsável por…" },
    {
      term: "I'm in charge of…",
      translation: "eu sou responsável por, estou à frente de…",
    },
    { term: "team", translation: "equipe, time" },
    { term: "role", translation: "cargo, função" },
    { term: "based in", translation: "sediado em, baseado em" },
    { term: "experience", translation: "experiência" },
    { term: "Nice to meet you.", translation: "Prazer em conhecer você." },
    { term: "feel free to…", translation: "fique à vontade para…" },
    { term: "reach out", translation: "entrar em contato" },
  ],
  notebook: [
    {
      heading: "Quem você é em três frases",
      body: [
        "A apresentação de trabalho começa com o nome: I'm Marina. ou My name is Marina. Depois vem o cargo, com work as: I work as a developer.",
        "Work as vem antes da profissão, sem artigo: work as a designer, work as an analyst, work as a teacher. O a ou an só aparece quando você diz o que é: I'm a designer.",
        "Para a empresa, use work at (lugar, empresa) ou work for (empresa, chefe): I work at a small studio. I work for a bank.",
      ],
      table: {
        columns: ["o que dizer", "forma", "exemplo"],
        rows: [
          ["nome", "I'm… / My name is…", "I'm Marina."],
          ["cargo", "I work as a…", "I work as a developer."],
          ["empresa", "I work at / for…", "I work at a small company."],
          ["lugar", "I'm based in…", "I'm based in São Paulo."],
        ],
      },
    },
    {
      heading: "O que você faz no dia a dia",
      body: [
        "Para falar das suas tarefas, use I'm responsible for ou I'm in charge of. As duas expressões pedem for ou of antes da pessoa ou da coisa: I'm responsible for the sales team.",
        "I'm in charge of soa como “estou à frente de”: I'm in charge of two projects. I'm responsible for também funciona para clientes: I'm responsible for three clients.",
        "Se preferir, diga com work with ou help: I work with the design team. I help customers with their orders.",
      ],
      examples: [
        { en: "I'm responsible for the marketing team.", pt: "Eu sou responsável pela equipe de marketing." },
        { en: "I'm in charge of two projects.", pt: "Eu estou à frente de dois projetos." },
        { en: "I work with customers and I help them with their orders.", pt: "Eu trabalho com clientes e ajudo eles com os pedidos." },
      ],
    },
    {
      heading: "Experiência e contato",
      body: [
        "Para a experiência, use I have + tempo + of experience: I have three years of experience. Se ainda está começando, diga This is my first job in….",
        "Também dá para contar quando começou: I started in 2022. ou I started as an intern.",
        "Para fechar, diga como as pessoas podem falar com você: Feel free to reach out. You can message me here. You can reach me at my email.",
      ],
      examples: [
        { en: "I have five years of experience in sales.", pt: "Tenho cinco anos de experiência em vendas." },
        { en: "This is my first job in marketing.", pt: "Este é meu primeiro trabalho em marketing." },
        { en: "Feel free to reach out. You can message me here.", pt: "Fique à vontade para entrar em contato. Pode me mandar mensagem aqui." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "wk-intro-a1",
      prompt: "Hi, I'm Ana. I ___ as a project manager.",
      options: ["work", "am work", "working"],
      answer: 0,
      explanation:
        "I work as a project manager. Work é o verbo; as vem antes do cargo e não precisa de a.",
    },
    {
      kind: "build",
      id: "wk-intro-a2",
      prompt: "Monte: “Eu trabalho em uma empresa pequena.”",
      bank: ["I", "work", "at", "a", "small", "company", "in"],
      answer: ["I", "work", "at", "a", "small", "company"],
      hint: "empresa pede at (ou for)",
      explanation:
        "I work at a small company. Para o lugar ou a empresa, use work at (ou work for).",
    },
    {
      kind: "type",
      id: "wk-intro-a3",
      prompt: "Complete: “I'm responsible ___ the marketing team.”",
      answer: ["for"],
      explanation:
        "I'm responsible for the marketing team. Responsible sempre pede for antes da pessoa ou da coisa de que você cuida.",
    },
    {
      kind: "context",
      id: "wk-intro-a4",
      prompt: "Responda: você é designer em um estúdio.",
      context: "So, what do you do?",
      answer: [
        "i'm a designer at a studio",
        "i am a designer at a studio",
        "i work as a designer at a studio",
        "i'm a designer in a studio",
        "i am a designer in a studio",
        "i work as a designer in a studio",
      ],
      explanation:
        "I'm a designer at a studio. Para falar do seu trabalho, use I'm a + profissão + at + lugar; I work as a designer at a studio também vale.",
    },
    {
      kind: "choice",
      id: "wk-intro-a5",
      prompt: "“Nice to meet you.” — “Nice to meet you, ___.”",
      options: ["too", "also", "two"],
      answer: 0,
      explanation:
        "Nice to meet you too. Too, no fim da frase, quer dizer “também”. Two é o número dois.",
    },
    {
      kind: "build",
      id: "wk-intro-a6",
      prompt: "Monte: “Eu sou responsável pelo time de vendas.”",
      bank: ["I'm", "responsible", "for", "the", "sales", "team", "in"],
      answer: ["I'm", "responsible", "for", "the", "sales", "team"],
      hint: "responsible + for",
      explanation:
        "I'm responsible for the sales team. Responsible pede for antes da equipe ou da tarefa.",
    },
    {
      kind: "dictation",
      id: "wk-intro-a7",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I work as a developer at a small company.",
      answer: ["i work as a developer at a small company"],
      hint: "work as + profissão; at + empresa",
      explanation:
        "I work as a developer at a small company. Work as vem antes do cargo; at vem antes da empresa.",
    },
    {
      kind: "type",
      id: "wk-intro-a8",
      prompt: "Complete: “I have three years ___ experience.”",
      answer: ["of"],
      explanation:
        "Three years of experience. A quantidade de experiência vem com of: two years of experience, five years of experience.",
    },
    {
      kind: "speak",
      id: "wk-intro-a9",
      prompt: "Fale a frase no microfone.",
      audio: "I'm responsible for the new project.",
      hint: "responsible for sai junto",
      explanation:
        "Se o microfone perdeu o for, repita só “responsible for” e depois a frase inteira. O for precisa sair entre responsible e the project.",
    },
    {
      kind: "transform",
      id: "wk-intro-a10",
      prompt: "Transforme a frase para a pergunta.",
      source: "I work at a small company.",
      target: "question",
      answer: ["do you work at a small company"],
      hint: "com work, a pergunta começa com do",
      explanation:
        "Do you work at a small company? No presente simples, a pergunta com work pede Do + you + work.",
    },
    {
      kind: "order",
      id: "wk-intro-a11",
      prompt: "Coloque o diálogo em ordem: duas pessoas se apresentam em um evento de trabalho.",
      bank: [
        "Nice to meet you too. I'm Lucas.",
        "That's interesting. I work as a developer.",
        "Hi, I'm Ana. Nice to meet you.",
        "What do you do?",
        "I'm a designer. I work at a small studio.",
      ],
      answer: [
        "Hi, I'm Ana. Nice to meet you.",
        "Nice to meet you too. I'm Lucas.",
        "What do you do?",
        "I'm a designer. I work at a small studio.",
        "That's interesting. I work as a developer.",
      ],
      hint: "quem chega cumprimenta; a pergunta vem antes da resposta sobre o trabalho",
      explanation:
        "A conversa abre com a saudação e o nome, segue com a resposta, a pergunta What do you do?, a resposta sobre o trabalho e a reação de quem ouviu.",
    },
    {
      kind: "choice",
      id: "wk-intro-a12",
      prompt: "She's ___ charge of the new project.",
      options: ["in", "on", "at"],
      answer: 0,
      explanation:
        "She's in charge of the new project. A forma fixa é be in charge of something: estar à frente de algo.",
    },
  ],
  writing: {
    title: "Sua apresentação, em cinco linhas",
    situation:
      "Você entrou em uma empresa nova e vai se apresentar em um canal do time. Escreva uma mensagem curta para as pessoas que ainda não te conhecem.",
    prompt:
      "Apresente-se em 4 ou 5 frases: nome, cargo, onde trabalha, o que você faz, sua experiência e como as pessoas podem falar com você.",
    minWords: 35,
    maxWords: 85,
    checklist: [
      {
        id: "name",
        label: "Diga seu nome.",
        cue: "Use I'm… ou My name is….",
        patterns: ["\\bmy name is\\b", "\\bi'm\\b", "\\bi am\\b"],
      },
      {
        id: "role",
        label: "Diga seu cargo.",
        cue: "Use I work as a… ou I'm a… + profissão.",
        patterns: [
          "\\bi work as\\b",
          "\\bi'm an?\\b",
          "\\bi am an?\\b",
          "\\bmy role is\\b",
          "\\bmy job is\\b",
        ],
      },
      {
        id: "company",
        label: "Diga onde você trabalha.",
        cue: "Use I work at…, I work for… ou I'm a… at…. Ex.: I work at a bank.",
        patterns: [
          "\\bwork (?:at|for)\\b",
          "\\bworking (?:at|for)\\b",
          "\\bi'm at\\b",
          "\\bi am at\\b",
          "\\bi(?:'m| am) an? [a-zà-ÿ]+(?: [a-zà-ÿ]+){0,3} at\\b",
          "\\bi work as an? [a-zà-ÿ]+(?: [a-zà-ÿ]+){0,3} at\\b",
        ],
      },
      {
        id: "tasks",
        label: "Diga o que você faz no trabalho.",
        cue: "Use I'm responsible for…, I'm in charge of… ou I work with….",
        patterns: [
          "\\bresponsible for\\b",
          "\\bin charge of\\b",
          "\\bi work with\\b",
          "\\bi manage\\b",
          "\\bi lead\\b",
          "\\bi help\\b",
          "\\bi take care of\\b",
          "\\bmy job is to\\b",
        ],
      },
      {
        id: "experience",
        label: "Fale da sua experiência.",
        cue: "Use I have… years of experience, I started in… ou This is my first job in….",
        patterns: [
          "\\byears? of experience\\b",
          "\\bexperience\\b",
          "\\bi started\\b",
          "\\bi began\\b",
          "\\bthis is my first (?:job|role)\\b",
          "\\bbefore that\\b",
          "\\bi(?:'ve| have) worked\\b",
        ],
      },
      {
        id: "contact",
        label: "Diga como as pessoas podem falar com você.",
        cue: "Use Feel free to reach out, You can message me here ou You can reach me at….",
        patterns: [
          "\\bfeel free to\\b",
          "\\breach (?:me|out)\\b",
          "\\breach out\\b",
          "\\bmessage me\\b",
          "\\bemail me\\b",
          "\\bcontact me\\b",
          "\\bmy email is\\b",
          "\\bfind me\\b",
        ],
      },
    ],
    phraseBank: [
      {
        heading: "Abrir",
        phrases: [
          { en: "Hi everyone, I'm Marina.", pt: "Olá a todos, eu sou a Marina." },
          { en: "My name is Marina, and I'm new on the team.", pt: "Meu nome é Marina, e eu sou nova no time." },
          { en: "I'd like to introduce myself.", pt: "Eu gostaria de me apresentar." },
        ],
      },
      {
        heading: "Cargo e empresa",
        phrases: [
          { en: "I work as a marketing analyst at Bright Studio.", pt: "Eu trabalho como analista de marketing na Bright Studio." },
          { en: "I'm a developer at a small company.", pt: "Eu sou desenvolvedor em uma empresa pequena." },
          { en: "I work for a bank in São Paulo.", pt: "Eu trabalho para um banco em São Paulo." },
          { en: "I'm based in Recife.", pt: "Eu trabalho a partir do Recife / sou sediado no Recife." },
        ],
      },
      {
        heading: "O que você faz",
        phrases: [
          { en: "I'm responsible for social media and the website.", pt: "Eu sou responsável pelas redes sociais e pelo site." },
          { en: "I'm in charge of two projects.", pt: "Eu estou à frente de dois projetos." },
          { en: "I work with the sales team.", pt: "Eu trabalho com a equipe de vendas." },
          { en: "I help customers with their orders.", pt: "Eu ajudo clientes com os pedidos." },
        ],
      },
      {
        heading: "Experiência",
        phrases: [
          { en: "I have three years of experience in marketing.", pt: "Tenho três anos de experiência em marketing." },
          { en: "I started in 2022.", pt: "Eu comecei em 2022." },
          { en: "Before that, I worked as a teacher.", pt: "Antes disso, eu trabalhei como professor." },
          { en: "This is my first job in this area.", pt: "Este é meu primeiro trabalho nesta área." },
        ],
      },
      {
        heading: "Fechar",
        phrases: [
          { en: "Feel free to reach out.", pt: "Fique à vontade para entrar em contato." },
          { en: "You can message me here.", pt: "Você pode me mandar mensagem aqui." },
          { en: "You can reach me at marina@example.com.", pt: "Você pode me encontrar em marina@example.com." },
          { en: "Thanks, everyone!", pt: "Obrigada a todos!" },
          { en: "Have a great day!", pt: "Tenha um ótimo dia!" },
        ],
      },
    ],
    model:
      "Hi everyone, I'm Marina. I'm a marketing analyst at Bright Studio. I work with the sales team and I'm responsible for social media. I have three years of experience in marketing. Feel free to reach out — you can message me here. Thanks!",
  },
  task: {
    title: "Sua apresentação em 30 segundos",
    body:
      "Sem ler, fale sua apresentação em voz alta: nome, cargo, onde trabalha, o que faz e como as pessoas podem falar com você. Use frases completas: I'm…, I work as…, I work at….",
  },
};

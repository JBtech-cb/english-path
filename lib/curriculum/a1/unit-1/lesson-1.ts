import type { Lesson } from "@/lib/curriculum/types";

export const lesson1: Lesson = {
  slug: "licao-1",
  number: 1,
  title: "I am, you are, he is",
  subtitle: "Quem é quem na frase, e o verbo que muda com cada pessoa",
  goal:
    "Apresentar você e outra pessoa usando o verbo to be na forma afirmativa, sem esquecer o sujeito.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "fala"],
  newWords: [
    { term: "hello", translation: "olá" },
    { term: "hi", translation: "oi", note: "mais informal que hello" },
    { term: "name", translation: "nome" },
    { term: "student", translation: "estudante, aluno" },
    { term: "teacher", translation: "professor, professora" },
    { term: "friend", translation: "amigo, amiga" },
    { term: "from", translation: "de, vindo de", note: "para origem" },
    { term: "tired", translation: "cansado, cansada" },
    { term: "happy", translation: "feliz" },
    { term: "Brazil", translation: "Brasil" },
  ],
  notebook: [
    {
      heading: "Toda frase inglesa tem sujeito",
      body: [
        "Em português a gente diz “estou cansado” e todo mundo entende. Em inglês não existe essa liberdade: a frase precisa dizer quem, sempre. O sujeito pode ser um nome (Ana, my brother) ou um pronome.",
        "São sete pronomes, e nenhum deles tem tradução opcional. Repare que you serve para uma pessoa e para várias — só o contexto diz.",
      ],
      table: {
        columns: ["pronome", "tradução", "quando usar"],
        rows: [
          ["I", "eu", "quem fala"],
          ["you", "você, vocês", "com quem se fala"],
          ["he", "ele", "homem ou menino"],
          ["she", "ela", "mulher ou menina"],
          ["it", "ele, ela", "coisa, animal, lugar ou tempo"],
          ["we", "nós", "quem fala mais outra pessoa"],
          ["they", "eles, elas", "um grupo de pessoas ou coisas"],
        ],
      },
    },
    {
      heading: "O verbo to be tem três formas no presente",
      body: [
        "O verbo ser e estar é um só em inglês: to be. Ele muda conforme o sujeito, e não existe uma forma que sirva para todos. São três: am, is e are.",
        "A contração com apóstrofo é o que você vai ouvir em quase toda conversa. Ela não é informal demais: aparece em e-mail, série e entrevista.",
      ],
      table: {
        columns: ["sujeito", "forma completa", "contração"],
        rows: [
          ["I", "I am", "I'm"],
          ["you", "you are", "you're"],
          ["he", "he is", "he's"],
          ["she", "she is", "she's"],
          ["it", "it is", "it's"],
          ["we", "we are", "we're"],
          ["they", "they are", "they're"],
        ],
      },
      examples: [
        { en: "I am Ana.", pt: "Eu sou a Ana." },
        { en: "She is tired.", pt: "Ela está cansada." },
        { en: "We are from Brazil.", pt: "Nós somos do Brasil." },
        { en: "They are students.", pt: "Eles são estudantes." },
        { en: "It is cold today.", pt: "Está frio hoje." },
      ],
    },
    {
      heading: "Um verbo, quatro usos",
      body: [
        "To be não é só “ser”. Ele também descreve estado, origem e idade — os quatro assuntos de uma apresentação.",
        "Nome: I'm Ana. Estado: I'm fine. Origem: She's from Portugal. Idade: He's nineteen. Em todos os casos, o inglês usa o mesmo verbo onde o português trocaria entre ser e estar.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "l1-a1",
      prompt: "Qual pronome completa a frase? “___ am a student.”",
      options: ["He", "I", "They"],
      answer: 1,
      hint: "quem fala é sempre I",
      explanation:
        "I é o único sujeito que usa am. He pede is e They pede are.",
    },
    {
      kind: "build",
      id: "l1-a2",
      prompt: "Monte a frase: “Eu sou do Brasil.”",
      bank: ["I", "am", "from", "Brazil", "is", "are", "you"],
      answer: ["I", "am", "from", "Brazil"],
      hint: "sujeito + verbo + de onde",
      explanation:
        "A ordem é sujeito + verbo + informação: I am from Brazil. Brazil não leva artigo em inglês.",
    },
    {
      kind: "type",
      id: "l1-a3",
      prompt: "She ___ my sister.",
      answer: ["is"],
      hint: "to be com she",
      explanation: "Com he, she e it a forma é is. Na fala: she's my sister.",
    },
    {
      kind: "choice",
      id: "l1-a4",
      prompt: "They ___ from Japan.",
      options: ["am", "is", "are"],
      answer: 2,
      explanation:
        "They é plural, então usa are. They're from Japan — “eles são do Japão”.",
    },
    {
      kind: "type",
      id: "l1-a5",
      prompt: "Traduza para o inglês: “Ela está cansada.”",
      answer: ["she is tired", "she's tired"],
      explanation:
        "To be cobre estado, e o inglês não separa ser de estar: she is tired.",
    },
    {
      kind: "build",
      id: "l1-a6",
      prompt: "Monte a frase: “Nós estamos felizes hoje.”",
      bank: ["We", "are", "happy", "today", "is", "am"],
      answer: ["We", "are", "happy", "today"],
      explanation: "We pede are, sempre: We are happy today.",
    },
    {
      kind: "choice",
      id: "l1-a7",
      prompt: "Qual é a contração de “he is”?",
      options: ["he's", "his", "hes"],
      answer: 0,
      explanation:
        "he's = he is. Cuidado: his é o possessivo (“o nome dele”), não é verbo.",
    },
    {
      kind: "type",
      id: "l1-a8",
      prompt: "It ___ cold in London.",
      answer: ["is"],
      explanation:
        "It fala do tempo e leva is. Na fala: it's cold in London — “está frio em Londres”.",
    },
    {
      kind: "choice",
      id: "l1-a9",
      prompt: "“___ are a good teacher.",
      options: ["He", "You", "She"],
      answer: 1,
      explanation:
        "Só you combina com are. He e She pedem is: He is a good teacher.",
    },
    {
      kind: "build",
      id: "l1-a10",
      prompt: "Monte a frase: “Meus amigos estão em casa.”",
      bank: ["My", "friends", "are", "at", "home", "is"],
      answer: ["My", "friends", "are", "at", "home"],
      hint: "my friends equivale a they",
      explanation:
        "My friends é plural, então usa are. Este é o erro mais comum de quem pensa em português: o sujeito é longo, mas o verbo segue o plural.",
    },
    {
      kind: "type",
      id: "l1-a11",
      prompt: "Traduza para o inglês: “Eu sou a Ana.”",
      answer: ["i am ana", "i'm ana"],
      explanation:
        "Com nome, am ou a contração I'm. Ana é nome próprio e fica com maiúscula.",
    },
    {
      kind: "choice",
      id: "l1-a12",
      prompt: "Qual é a contração de “they are”?",
      options: ["they're", "their", "there"],
      answer: 0,
      explanation:
        "they're = they are. their é possessivo e there é lugar (“ali”).",
    },
  ],
  task: {
    title: "Diga em voz alta antes de seguir",
    body:
      "Apresente-se três vezes seguidas, mudando só o final: “Hi, I'm ___. I'm from ___.” Depois fale de alguém: “This is ___. He's a student.” Se travar, volte à tabela do to be — não decore a frase inteira.",
  },
};

import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — Past and plans",
  subtitle: "Você conta o que aconteceu e o que vai acontecer",
  goal:
    "Conversar sobre o fim de semana que passou e sobre os planos para os próximos dias, do começo ao fim — e fechar o A1.",
  minutes: 10,
  skills: ["gramatica", "escuta", "fala", "leitura"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 6 ensinou: was e were (afirmativa, negativa e pergunta), there was e there were, going to com o verbo na forma base, be going to be, e o tempo certo em cada frase — yesterday e last night para o passado, tonight e next weekend para o plano.",
        "Não é prova de gramática. É uma situação: alguém pergunta como foi seu fim de semana e o que você vai fazer no próximo.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou was, were ou a resposta curta? Lição 1. Errou going to, a negativa ou a pergunta sobre o plano? Lição 2. Errou there was, there were ou be going to be? Lição 3.",
        "Na dúvida entre passado e plano, olhe a palavra de tempo: yesterday e last pedem was ou were; tonight, tomorrow e next pedem going to.",
      ],
    },
    {
      heading: "O A1 fecha aqui",
      body: [
        "Você começou no to be do presente e chega ao passado com was e were e ao futuro com going to. Isso é o A1 inteiro: se apresentar, descrever a casa, pedir comida, falar da rotina, pedir o caminho, contar o que aconteceu e o que vai acontecer.",
        "O próximo nível, A2, junta a ideia de passado com os outros verbos (went, worked, played) e aprofunda os planos.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "cp6-a1",
      prompt: "“Where ___ you yesterday?” — “I was at work.”",
      options: ["was", "were", "did"],
      answer: 1,
      explanation:
        "You leva were: Where were you yesterday? A resposta curta usa was porque o sujeito virou I.",
    },
    {
      kind: "build",
      id: "cp6-a2",
      prompt: "Monte: “Ela não estava cansada depois do trabalho.”",
      bank: ["She", "wasn't", "tired", "after", "work", "weren't"],
      answer: ["She", "wasn't", "tired", "after", "work"],
      hint: "she com was; negativa em uma palavra: wasn't",
      explanation:
        "She wasn't tired after work. She pede was, e a negativa é wasn't (was not). Weren't seria para you, we ou they.",
    },
    {
      kind: "type",
      id: "cp6-a3",
      prompt: "Complete: “They ___ going to visit the museum next weekend.” (vão)",
      answer: ["are"],
      explanation:
        "They leva are no going to: They are (They're) going to visit. O going to não muda com o sujeito.",
    },
    {
      kind: "choice",
      id: "cp6-a4",
      prompt: "There ___ two concerts at the park last week.",
      options: ["was", "were", "is"],
      answer: 1,
      explanation:
        "Two concerts é plural, então there were. O was pediria uma coisa só, e is é presente.",
    },
    {
      kind: "build",
      id: "cp6-a5",
      prompt: "Monte: “Eu vou ligar para você amanhã.”",
      bank: ["I'm", "going", "to", "call", "you", "tomorrow", "going"],
      answer: ["I'm", "going", "to", "call", "you", "tomorrow"],
      hint: "going to + call",
      explanation:
        "I'm going to call you tomorrow. O plano é I'm going to, o verbo fica na forma base (call) e tomorrow fecha.",
    },
    {
      kind: "type",
      id: "cp6-a6",
      prompt: "Traduza para o inglês: “Ele não vai viajar na semana que vem.”",
      answer: [
        "he isn't going to travel next week",
        "he is not going to travel next week",
      ],
      explanation:
        "He isn't going to travel next week. A negativa entra no be (isn't / is not), e next week fica no fim, sem preposição.",
    },
    {
      kind: "choice",
      id: "cp6-a7",
      prompt: "“___ there a party at the hotel last night?” — “Yes, there was.”",
      options: ["Was", "Were", "Is"],
      answer: 0,
      explanation:
        "A resposta é Yes, there was, então a pergunta também usa was: Was there a party…? There were pediria plural.",
    },
    {
      kind: "type",
      id: "cp6-a8",
      prompt: "Complete: “___ you going to work this weekend?” (pergunta com você)",
      answer: ["are"],
      explanation:
        "Are you going to work this weekend? O be (are) vai na frente do sujeito na pergunta.",
    },
    {
      kind: "dictation",
      id: "cp6-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "We were at the concert last night.",
      answer: ["we were at the concert last night"],
      hint: "we pede were; last night fecha",
      explanation:
        "We were at the concert last night. We leva were, e last night, sem preposição, fecha o passado.",
    },
    {
      kind: "speak",
      id: "cp6-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "What are you going to do next weekend?",
      hint: "going to do sai junto",
      explanation:
        "Se o microfone perdeu o next weekend, repita só “next weekend” e depois a pergunta inteira. O are precisa sair antes de you.",
    },
    {
      kind: "transform",
      id: "cp6-a11",
      prompt: "Transforme a frase para a pergunta.",
      source: "She is going to buy a ticket tomorrow.",
      target: "question",
      answer: ["is she going to buy a ticket tomorrow"],
      hint: "na pergunta, o is passa na frente de she",
      explanation:
        "Is she going to buy a ticket tomorrow? O be (is) vai para a frente do sujeito; going to buy e o resto não mudam.",
    },
    {
      kind: "order",
      id: "cp6-a12",
      prompt:
        "Coloque o diálogo em ordem: alguém pergunta do seu fim de semana e dos seus planos.",
      bank: [
        "What are you going to do next weekend?",
        "Great! See you next week.",
        "How was your weekend?",
        "I'm going to travel with my family.",
        "It was a little boring. I was at home.",
      ],
      answer: [
        "How was your weekend?",
        "It was a little boring. I was at home.",
        "What are you going to do next weekend?",
        "I'm going to travel with my family.",
        "Great! See you next week.",
      ],
      hint: "o passado abre; o plano vem depois da pergunta sobre o próximo fim de semana",
      explanation:
        "A conversa abre com How was…?, responde com was, pergunta o plano com What are you going to do…?, recebe o plano e fecha com a despedida.",
    },
  ],
  task: {
    title: "Seu A1 em voz alta",
    body:
      "Grave ou fale sozinho um resumo de trinta segundos: como foi seu último fim de semana (duas frases com was, were ou there was), um lugar que você conheceu e uma pessoa que estava lá, e dois planos para a semana que vem com I'm going to. Depois ouça e confira três coisas: o was/were certo, o verbo na forma base depois de going to e as palavras de tempo no lugar certo.",
  },
};

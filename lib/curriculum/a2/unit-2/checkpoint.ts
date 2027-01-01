import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — Plans and invitations",
  subtitle: "Você fala do futuro, convida, aceita e recusa",
  goal:
    "Falar de planos e compromissos, fazer um convite, aceitar e recusar com educação — e fechar a unidade 2 do A2.",
  minutes: 10,
  skills: ["gramatica", "escuta", "fala", "escrita"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 2 ensinou: going to para planos (I'm going to study), presente contínuo para compromissos marcados (I'm meeting Ana on Friday), convites com Would you like to…?, Do you want to…?, Are you free…?, How about…? e Shall we…?, aceitar com I'd love to / That sounds great e recusar com I can't, sorry / I'd love to, but… + motivo + outra data.",
        "Não é prova de gramática. É uma situação: alguém te chama para algo e você convida, aceita ou recusa por escrito.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou going to ou o presente contínuo do compromisso? Lição 1. Errou Would you like to, How about ou a resposta para aceitar? Lição 2. Errou a recusa, o motivo ou a sugestão de outra data? Lição 3.",
        "Antes de conferir, faça a pergunta que resolve quase tudo: a frase tem am, is ou are + going to? Então o verbo fica na base. A frase tem can't, have to ou Let's? O verbo também fica na base.",
      ],
    },
    {
      heading: "A unidade 2 do A2 fecha aqui",
      body: [
        "Na unidade 1 você contou o que aconteceu. Aqui você deu o próximo passo: falar do que vai acontecer, chamar alguém e responder a um convite sem travar — aceitando ou recusando com educação.",
        "A próxima unidade do A2 traz os comparativos: comparar coisas, recomendar e negociar preço e condições.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "a2u2cp-a1",
      prompt: "She ___ going to travel next month.",
      options: ["is", "are", "am"],
      answer: 0,
      explanation:
        "Com she, o verbo to be é is: She's going to travel next month. Going to pede o verbo na base (travel).",
    },
    {
      kind: "build",
      id: "a2u2cp-a2",
      prompt: "Monte: “Nós vamos ver um filme no sábado.”",
      bank: ["We", "are", "going", "to", "see", "a", "movie", "on", "Saturday", "seeing"],
      answer: ["We", "are", "going", "to", "see", "a", "movie", "on", "Saturday"],
      hint: "are going to + see; on Saturday fecha a frase",
      explanation:
        "We are going to see a movie on Saturday. Going to pede o verbo na base (see) e o tempo fica no fim.",
    },
    {
      kind: "type",
      id: "a2u2cp-a3",
      prompt: "Complete: “What are you ___ on Friday?” (do — compromisso marcado)",
      answer: ["doing"],
      explanation:
        "What are you doing on Friday? Compromisso marcado usa o presente contínuo: are + doing.",
    },
    {
      kind: "choice",
      id: "a2u2cp-a4",
      prompt: "___ you like to come to a barbecue on Sunday?",
      options: ["Would", "Do", "Are"],
      answer: 0,
      explanation:
        "Would you like to come…? é o convite educado; o verbo come fica na base. Do pediria want e Are pediria free.",
    },
    {
      kind: "type",
      id: "a2u2cp-a5",
      prompt: "Complete: “Are you ___ on Saturday?” (livre)",
      answer: ["free"],
      explanation:
        "Are you free on Saturday? Free é “livre, disponível” — a pergunta checa a agenda antes do convite.",
    },
    {
      kind: "build",
      id: "a2u2cp-a6",
      prompt: "Monte: “Que tal um filme na sexta?”",
      bank: ["How", "about", "a", "movie", "on", "Friday", "what", "seeing"],
      answer: ["How", "about", "a", "movie", "on", "Friday"],
      hint: "How about + coisa (ou verbo com -ing); on Friday = na sexta",
      explanation:
        "How about a movie on Friday? How about sugere o programa; também valeria How about seeing a movie…?",
    },
    {
      kind: "choice",
      id: "a2u2cp-a7",
      prompt:
        "“Would you like to come to the party?” — “I'd ___ to, but I'm busy.”",
      options: ["love", "loved", "liking"],
      answer: 0,
      explanation:
        "I'd love to, but… mostra que gostou do convite antes de recusar. Depois de would, o verbo fica na base (love).",
    },
    {
      kind: "type",
      id: "a2u2cp-a8",
      prompt: "Complete: “I can't, sorry. I ___ to study for a test.” (tenho que)",
      answer: ["have"],
      explanation:
        "I have to study for a test. Have to + verbo na base dá o motivo da recusa: tenho que estudar.",
    },
    {
      kind: "dictation",
      id: "a2u2cp-a9",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Are you free on Sunday? We are going to a concert.",
      answer: [
        "are you free on sunday we are going to a concert",
        "are you free on sunday we're going to a concert",
      ],
      hint: "Are you free abre a pergunta; going to + a concert fecha",
      explanation:
        "Are you free on Sunday? We are going to a concert. Free checa a agenda e going to + verbo na base fala do plano.",
    },
    {
      kind: "speak",
      id: "a2u2cp-a10",
      prompt: "Fale a pergunta no microfone.",
      audio: "Would you like to have lunch with me on Friday?",
      hint: "Would you like to soa como uma pergunta só; on Friday no fim",
      explanation:
        "Se o microfone perdeu o on Friday, repita só “on Friday” e depois a pergunta inteira. O verbo have fica na base depois de to.",
    },
    {
      kind: "order",
      id: "a2u2cp-a11",
      prompt:
        "Coloque o diálogo em ordem: alguém convida você para uma festa de aniversário.",
      bank: [
        "I'd love to! When is it?",
        "Would you like to come to my birthday party?",
        "Great. I'm going to bring a dessert.",
        "It's on Saturday, at seven.",
      ],
      answer: [
        "Would you like to come to my birthday party?",
        "I'd love to! When is it?",
        "It's on Saturday, at seven.",
        "Great. I'm going to bring a dessert.",
      ],
      hint: "o convite abre; a pergunta sobre o dia vem antes da resposta com sábado e hora",
      explanation:
        "A conversa abre com Would you like to come…?, recebe I'd love to! When is it?, responde It's on Saturday, at seven e fecha com o plano de levar a sobremesa.",
    },
    {
      kind: "invite",
      id: "a2u2cp-a12",
      prompt:
        "Recuse o convite com educação e sugira outra data. A mensagem precisa ter todas as partes do checklist.",
      move: "decline",
      situation:
        "Um colega convidou você para jantar na sexta-feira, mas você já tem um jantar de família. Escreva a resposta: agradeça, recuse, diga o motivo e sugira outro dia ou outra data.",
      minWords: 18,
      explanation:
        "A recusa educada tem quatro partes: thanks for… / I'd love to, but…, I can't…, o motivo (I already have a family dinner) e a alternativa (Maybe next weekend? / How about Sunday instead?). O verbo depois de can't e de have to fica na base.",
      checklist: [
        {
          id: "thanks",
          label: "Agradece ou mostra que gostou do convite",
          cue: "Thanks for inviting me! / I'd love to, but… / Thank you for the invitation!",
          patterns: [
            "thanks for",
            "thank you for",
            "i'd love to",
            "i would love to",
            "that's very kind",
            "that's nice",
            "how nice",
          ],
        },
        {
          id: "decline",
          label: "Recusa o convite",
          cue: "I can't, sorry. / Unfortunately, I can't go.",
          patterns: [
            "i can't",
            "i cannot",
            "i'm afraid",
            "i won't be able",
            "i'm busy",
            "i am busy",
            "i have to",
            "unfortunately",
            "but i'm",
            "but i am",
          ],
        },
        {
          id: "reason",
          label: "Dá o motivo",
          cue: "I already have a family dinner. / I have to work. / I'm going to my sister's house.",
          patterns: [
            "have to",
            "going to",
            "my family",
            "family",
            "already have",
            "i work",
            "working",
            "my sister",
            "my mother",
            "my cousin",
            "my friend",
          ],
        },
        {
          id: "alternative",
          label: "Sugere outro dia ou outra data",
          cue: "Maybe next weekend? / How about Sunday instead? / Can we meet next week?",
          patterns: [
            "how about",
            "what about",
            "maybe next",
            "another day",
            "instead",
            "next week",
            "next weekend",
            "sunday",
            "can we meet",
            "let's do it",
          ],
        },
      ],
      bank: [
        { en: "Thank you for the invitation!", pt: "Obrigado pelo convite!" },
        { en: "I can't go on Friday. I already have a family dinner.", pt: "Não posso ir na sexta. Já tenho um jantar de família." },
        { en: "I'd love to, but I'm busy on Friday.", pt: "Adoraria, mas estou ocupado na sexta." },
        { en: "Maybe next weekend?", pt: "Talvez no próximo fim de semana?" },
        { en: "How about Sunday instead?", pt: "Que tal domingo, em vez disso?" },
      ],
      samples: [
        "Hello, Mark! Thank you for inviting me, but I can't go on Friday. I already have a family dinner. Maybe next weekend?",
        "Hi, Leo! I'd love to have dinner with you, but I'm going to my sister's house on Friday. How about Sunday instead?",
      ],
    },
  ],
  task: {
    title: "Seu convite em 30 segundos",
    body:
      "Em voz alta, conte os seus planos para o próximo fim de semana com going to e um compromisso já marcado no presente contínuo. Depois faça um convite a alguém e responda a ele como se você não pudesse ir: agradeça, recuse, dê o motivo e sugira outro dia. Feche ouvindo a si mesmo e conferindo três coisas: going to + verbo na base, o verbo na base depois de can't e de have to e uma alternativa no fim da recusa.",
  },
};

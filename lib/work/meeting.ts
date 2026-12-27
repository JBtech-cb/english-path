import type { WorkMission } from "./types";

export const meeting: WorkMission = {
  slug: "reuniao",
  number: 5,
  part: 2,
  title: "A meeting that moves forward",
  subtitle:
    "Pedir a palavra, dar sua opinião e confirmar quem faz o quê",
  goal:
    "Participar de uma reunião em inglês: entender o que foi combinado, pedir a palavra, dar sua opinião, discordar com educação e confirmar os próximos passos.",
  minutes: 13,
  skills: ["escuta", "fala", "vocabulario", "gramatica"],
  place: "reunião",
  canDo:
    "participar de uma reunião curta, dar minha opinião e confirmar os próximos passos.",
  newWords: [
    { term: "agenda", translation: "pauta, ordem do dia" },
    { term: "item", translation: "ponto, item da pauta" },
    { term: "Let's start with…", translation: "Vamos começar com…" },
    { term: "Can I add something?", translation: "Posso acrescentar algo?" },
    { term: "I agree.", translation: "Concordo." },
    {
      term: "I'm not sure about that.",
      translation: "Não tenho certeza sobre isso.",
    },
    { term: "That's a good point.", translation: "É um bom ponto." },
    { term: "Let's move on to…", translation: "Vamos passar para…" },
    { term: "Who is going to…?", translation: "Quem vai…?" },
    { term: "I'll take care of it.", translation: "Eu cuido disso." },
    {
      term: "Let's talk about it offline.",
      translation: "Vamos conversar sobre isso depois, fora da reunião.",
    },
    { term: "deadline", translation: "prazo" },
  ],
  notebook: [
    {
      heading: "Abrir e seguir a pauta",
      body: [
        "Quem conduz a reunião abre com Let's start with the agenda. ou Let's start with the first item. Agenda é a pauta.",
        "Para passar ao próximo ponto, use Let's move on to the next item. ou The next point is the launch date.",
        "Para pedir a palavra, use Can I add something? ou Could I say something here? — são formas educadas de entrar na conversa.",
      ],
      table: {
        columns: ["momento", "frase", "uso"],
        rows: [
          ["abrir", "Let's start with the agenda.", "quem conduz começa"],
          [
            "pedir a palavra",
            "Can I add something?",
            "você quer entrar na conversa",
          ],
          [
            "seguir",
            "Let's move on to the next point.",
            "a pauta continua",
          ],
        ],
      },
      examples: [
        {
          en: "Let's start with the agenda. The first item is the launch date.",
          pt: "Vamos começar pela pauta. O primeiro ponto é a data de lançamento.",
        },
        {
          en: "Can I add something? I think we need one more week.",
          pt: "Posso acrescentar algo? Acho que precisamos de mais uma semana.",
        },
      ],
    },
    {
      heading: "Dar opinião e discordar sem brigar",
      body: [
        "Para dar sua opinião, use I think we should… ou In my opinion, we need to…: I think we should launch on the tenth.",
        "Para concordar, use I agree. ou I think so too. Para discordar com educação, comece reconhecendo: That's a good point, but… ou I'm not sure about that. What if we…?",
        "Se a discussão está longa, proponha conversar depois: Let's talk about it offline. Offline aqui quer dizer “fora da reunião”, não “sem internet”.",
      ],
      examples: [
        {
          en: "That's a good point, but the review may take two weeks.",
          pt: "É um bom ponto, mas a revisão pode levar duas semanas.",
        },
        {
          en: "I'm not sure about that. What if we wait one more week?",
          pt: "Não tenho certeza sobre isso. E se esperarmos mais uma semana?",
        },
      ],
    },
    {
      heading: "Confirmar quem faz o quê",
      body: [
        "No fim da reunião, resuma o combinado com nomes e verbos: Ana will send the invite. Bruno will book the room. O will marca o que ficou decidido.",
        "Para perguntar de quem é a tarefa, use Who is going to…?: Who is going to talk to the client?",
        "Para oferecer-se, use I'll take care of it. ou I'll send it today. Para confirmar que todos entenderam, pergunte Does that work for everyone?",
      ],
      examples: [
        {
          en: "So, Ana will send the invite and Bruno will book the room. Does that work for everyone?",
          pt: "Então, a Ana vai mandar o convite e o Bruno vai reservar a sala. Funciona para todos?",
        },
        {
          en: "I'll take care of it. I'll send the invite by Friday.",
          pt: "Eu cuido disso. Vou mandar o convite até sexta.",
        },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "wk-meet-a1",
      prompt: "Let's ___ with the first item on the agenda.",
      options: ["start", "starting", "to start"],
      answer: 0,
      explanation:
        "Let's start with the first item. Let's pede o verbo na forma normal: start. Com to ou -ing a frase não fica natural.",
    },
    {
      kind: "meeting",
      id: "wk-meet-a2",
      title: "Planejamento · lançamento do app",
      prompt: "Ouça o começo da reunião e responda.",
      lines: [
        {
          speaker: "Marina",
          text: "Good morning. Let's start with the agenda. The first item is the launch date.",
        },
        {
          speaker: "Pedro",
          text: "I think we should launch on the tenth of May.",
        },
        {
          speaker: "Marina",
          text: "That's a good point, but the app review may take two weeks. Could we launch on the twenty-fourth?",
        },
        {
          speaker: "Pedro",
          text: "Yes, that works for me.",
        },
      ],
      question: "Por que Marina não quer lançar no dia dez?",
      options: [
        "Porque a revisão do app pode levar duas semanas.",
        "Porque Pedro não vai estar no dia dez.",
        "Porque o app ainda não está pronto.",
      ],
      answer: 0,
      explanation:
        "Marina diz: “the app review may take two weeks”. Ela propõe o dia vinte e quatro, e Pedro concorda: “that works for me”.",
    },
    {
      kind: "build",
      id: "wk-meet-a3",
      prompt: "Monte: “Posso acrescentar algo?”",
      bank: ["Can", "I", "add", "something", "to", "say"],
      answer: ["Can", "I", "add", "something"],
      hint: "add something",
      explanation:
        "Can I add something? Para pedir a palavra, add something é o que você quer acrescentar.",
    },
    {
      kind: "choice",
      id: "wk-meet-a4",
      prompt: "I'm not sure ___ that. What if we wait one more week?",
      options: ["about", "with", "for"],
      answer: 0,
      explanation:
        "I'm not sure about that. Not sure about é a expressão fixa; about liga a dúvida ao assunto.",
    },
    {
      kind: "speak",
      id: "wk-meet-a5",
      prompt: "Discorde com educação no microfone.",
      audio: "I'm not sure about that. What if we wait one more week?",
      hint: "not sure about that; wait one more week",
      explanation:
        "I'm not sure about that. What if we wait one more week? Se o microfone perdeu o about, repita só “not sure about” e depois a frase inteira. What if…? é a forma educada de propor outra saída.",
    },
    {
      kind: "meeting",
      id: "wk-meet-a6",
      title: "Reunião de time · próximos passos",
      prompt: "Ouça o fim da reunião e responda.",
      lines: [
        {
          speaker: "Marina",
          text: "So, Ana will send the invite and Bruno will book the room. Does that work for everyone?",
        },
        {
          speaker: "Ana",
          text: "Yes, that works for me. I'll send the invite today.",
        },
        {
          speaker: "Bruno",
          text: "Sure. I'll book the room by Friday.",
        },
        {
          speaker: "Marina",
          text: "Great. Let's meet again next Monday at ten.",
        },
      ],
      question: "Quem vai reservar a sala?",
      options: ["Bruno.", "Ana.", "Marina."],
      answer: 0,
      explanation:
        "Marina diz que Bruno vai reservar a sala, e Bruno confirma: “I'll book the room by Friday.”",
    },
    {
      kind: "type",
      id: "wk-meet-a7",
      prompt: "Complete: “I'll ___ care of it.” (eu cuido disso)",
      answer: ["take"],
      explanation:
        "I'll take care of it. Take care of é cuidar de; com I'll, a frase vira uma oferta de assumir a tarefa.",
    },
    {
      kind: "context",
      id: "wk-meet-a8",
      prompt: "Responda: você vai falar com o cliente.",
      context: "Who is going to talk to the client?",
      answer: [
        "i'll talk to the client",
        "i will talk to the client",
        "i'll speak to the client",
        "i will speak to the client",
        "i can talk to the client",
      ],
      explanation:
        "I'll talk to the client. I'll = I will. Em uma reunião, I'll + verbo é o jeito mais comum de assumir uma tarefa na hora.",
    },
    {
      kind: "meeting",
      id: "wk-meet-a9",
      title: "Reunião com o cliente · prazo dos arquivos",
      prompt: "Ouça a conversa com o cliente e responda.",
      lines: [
        {
          speaker: "Cliente",
          text: "The new version looks great. When can you deliver the final files?",
        },
        {
          speaker: "Lia",
          text: "Could we deliver them on Friday?",
        },
        {
          speaker: "Cliente",
          text: "Friday is a little late. Is Wednesday possible?",
        },
        {
          speaker: "Lia",
          text: "Let me check with the team. I'll confirm by tomorrow.",
        },
      ],
      question: "Quando o cliente quer receber os arquivos finais?",
      options: [
        "Na quarta-feira.",
        "Na sexta-feira.",
        "Na próxima segunda-feira.",
      ],
      answer: 0,
      explanation:
        "O cliente diz: “Friday is a little late. Is Wednesday possible?” Ele prefere a quarta; Lia fica de confirmar depois de falar com o time.",
    },
    {
      kind: "build",
      id: "wk-meet-a10",
      prompt: "Monte: “Vamos passar para o próximo ponto.”",
      bank: ["Let's", "move", "on", "to", "the", "next", "point", "for"],
      answer: ["Let's", "move", "on", "to", "the", "next", "point"],
      hint: "move on to",
      explanation:
        "Let's move on to the next point. Move on to é passar para o próximo assunto.",
    },
    {
      kind: "dictation",
      id: "wk-meet-a11",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "Does that work for everyone?",
      answer: ["does that work for everyone"],
      hint: "Does abre a pergunta; work for everyone",
      explanation:
        "Does that work for everyone? A pergunta começa com Does porque o sujeito é that; work fica na forma normal.",
    },
    {
      kind: "speak",
      id: "wk-meet-a12",
      prompt: "Confirme uma tarefa no microfone: você vai mandar o convite até sexta.",
      audio: "I'll send the invite by Friday.",
      hint: "I'll send; by Friday",
      explanation:
        "I'll send the invite by Friday. By Friday quer dizer “até sexta”. O I'll mostra que você assumiu a tarefa.",
    },
  ],
  task: {
    title: "Sua participação em uma reunião de 5 minutos",
    body:
      "Com um colega ou em voz alta, conduza uma reunião curta: abra com Let's start with the agenda, peça a palavra com Can I add something?, dê sua opinião com I think we should…, discorde com I'm not sure about that. What if we…? e feche confirmando quem faz o quê: So, Ana will… and Bruno will…. Does that work for everyone?",
  },
};

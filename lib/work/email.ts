import type { WorkMission } from "./types";

export const email: WorkMission = {
  slug: "email",
  number: 3,
  title: "A short email that gets an answer",
  subtitle: "Assunto, abertura, pedido e fechamento em poucas linhas",
  goal:
    "Escrever um e-mail curto e claro: assunto com a ideia principal, saudação, motivo, pedido com prazo e fechamento educado.",
  minutes: 12,
  skills: ["gramatica", "vocabulario", "escuta", "fala", "escrita"],
  place: "e-mail curto",
  canDo: "escrever um e-mail curto com assunto, pedido e prazo.",
  newWords: [
    { term: "Subject", translation: "Assunto (do e-mail)" },
    { term: "I hope you're well.", translation: "Espero que você esteja bem." },
    { term: "I'm writing to…", translation: "Estou escrevendo para…" },
    { term: "I'd like to…", translation: "Eu gostaria de…" },
    { term: "Could you…?", translation: "Você poderia…?" },
    { term: "by Friday", translation: "até sexta-feira" },
    { term: "as soon as possible", translation: "o mais rápido possível" },
    { term: "attached", translation: "anexado, em anexo" },
    { term: "Let me know…", translation: "Me avise…" },
    { term: "any questions", translation: "alguma dúvida" },
    { term: "Best regards,", translation: "Atenciosamente," },
    { term: "Looking forward to your reply.", translation: "Aguardo a sua resposta." },
  ],
  notebook: [
    {
      heading: "Assunto: a ideia em até seis palavras",
      body: [
        "O assunto (Subject) diz do que o e-mail trata antes de qualquer abertura: Subject: Sales report for Friday. Sem saudação e sem frase inteira.",
        "Comece com maiúscula e use só as palavras que importam: o tema e, se ajudar, o prazo ou o nome do projeto.",
        "Um assunto vago como Subject: Hello ou Subject: Email não ajuda quem recebe. Prefira Subject: Invoice for March ou Subject: Question about the schedule.",
      ],
      examples: [
        { en: "Subject: Meeting on Friday", pt: "Assunto: Reunião na sexta" },
        { en: "Subject: Invoice for March", pt: "Assunto: Fatura de março" },
        { en: "Subject: Question about the schedule", pt: "Assunto: Dúvida sobre o cronograma" },
      ],
    },
    {
      heading: "Abertura e motivo",
      body: [
        "Comece com Hi, + nome, (mais próximo) ou Dear + nome, (mais formal). Em seguida, uma frase curta: I hope you're well.",
        "O motivo vem logo depois: I'm writing to + verbo. I'm writing to ask about…, I'm writing to confirm…, I'm writing to request….",
        "I'd like to… (I would like to…) também é educado e serve para dizer o que você quer: I'd like to change the meeting time.",
      ],
      examples: [
        { en: "Hi, Bia. I hope you're well.", pt: "Oi, Bia. Espero que você esteja bem." },
        { en: "I'm writing to ask about the sales report.", pt: "Estou escrevendo para perguntar sobre o relatório de vendas." },
        { en: "I'd like to change the meeting time.", pt: "Eu gostaria de mudar o horário da reunião." },
      ],
    },
    {
      heading: "Pedido, prazo e fechamento",
      body: [
        "Para pedir algo, use Could you + verbo…, please?. Could you é mais educado que Can you: Could you send me the report by Friday, please?",
        "By Friday quer dizer “até sexta-feira”, no máximo. As soon as possible quer dizer “o mais rápido possível”. Until marca até quando algo continua: I was at work until six.",
        "Se houver arquivo, diga Please find the invoice attached. ou I've attached the report. Para fechar, use Let me know if you have any questions. e Best regards, + seu nome.",
      ],
      examples: [
        { en: "Could you send me the report by Friday, please?", pt: "Você poderia me enviar o relatório até sexta, por favor?" },
        { en: "Please find the invoice attached.", pt: "A fatura está em anexo." },
        { en: "Let me know if you have any questions.", pt: "Me avise se tiver alguma dúvida." },
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "wk-mail-a1",
      prompt: "___: Sales report for Friday",
      options: ["Subject", "Hello", "Dear"],
      answer: 0,
      explanation:
        "Subject é o assunto: a ideia principal do e-mail em poucas palavras, antes de qualquer saudação.",
    },
    {
      kind: "build",
      id: "wk-mail-a2",
      prompt: "Monte: “Estou escrevendo para perguntar sobre o cronograma.”",
      bank: ["I'm", "writing", "to", "ask", "about", "the", "schedule", "for"],
      answer: ["I'm", "writing", "to", "ask", "about", "the", "schedule"],
      hint: "I'm writing to + verbo",
      explanation:
        "I'm writing to ask about the schedule. I'm writing to + verbo diz o motivo do e-mail já na primeira frase.",
    },
    {
      kind: "type",
      id: "wk-mail-a3",
      prompt: "Complete: “I ___ like to change the meeting time.” (gostaria)",
      answer: ["would", "'d"],
      hint: "would também pode aparecer como 'd",
      explanation:
        "I would like to change… ou I'd like to change… é o jeito educado de dizer o que você quer.",
    },
    {
      kind: "context",
      id: "wk-mail-a4",
      prompt: "Peça o relatório até sexta de forma educada.",
      context: "When do you need the report?",
      answer: [
        "could you send me the report by friday",
        "could you send me the report by friday please",
        "could you send the report by friday please",
        "could you send the report by friday",
        "can you send me the report by friday",
        "can you send the report by friday please",
      ],
      explanation:
        "Could you send me the report by Friday? Could you…? é o pedido educado, e by Friday quer dizer até sexta.",
    },
    {
      kind: "choice",
      id: "wk-mail-a5",
      prompt: "“Could you send the file ___ Friday?” — “Sure, no problem.”",
      options: ["by", "until", "in"],
      answer: 0,
      explanation:
        "By Friday = até sexta-feira, no máximo. Until marca até quando uma ação continua: I was at work until six.",
    },
    {
      kind: "type",
      id: "wk-mail-a6",
      prompt: "Complete: “Please find the invoice ___.” (em anexo)",
      answer: ["attached"],
      explanation:
        "Please find the invoice attached. Attached é o que vai anexado ao e-mail.",
    },
    {
      kind: "build",
      id: "wk-mail-a7",
      prompt: "Monte: “Me avise se você tiver dúvidas.”",
      bank: ["Let", "me", "know", "if", "you", "have", "any", "questions", "ask"],
      answer: ["Let", "me", "know", "if", "you", "have", "any", "questions"],
      hint: "Let me know = me avise",
      explanation:
        "Let me know if you have any questions. Let me know é a forma fixa para “me avise”.",
    },
    {
      kind: "dictation",
      id: "wk-mail-a8",
      prompt: "Ouça e escreva a frase inteira.",
      audio: "I'm writing to ask about the delivery date.",
      answer: [
        "i'm writing to ask about the delivery date",
        "i am writing to ask about the delivery date",
      ],
      hint: "I'm writing to + verbo",
      explanation:
        "I'm writing to ask about the delivery date. O motivo do e-mail vem logo depois de I'm writing to.",
    },
    {
      kind: "speak",
      id: "wk-mail-a9",
      prompt: "Fale o pedido no microfone.",
      audio: "Could you send me the schedule by Friday?",
      hint: "Could you sai junto",
      explanation:
        "Se o microfone perdeu o by Friday, repita só “by Friday” e depois a frase inteira. O Could you precisa sair no começo.",
    },
    {
      kind: "transform",
      id: "wk-mail-a10",
      prompt: "Transforme a frase para a pergunta.",
      source: "The meeting is on Friday.",
      target: "question",
      answer: ["is the meeting on friday"],
      hint: "com is, a pergunta começa com is",
      explanation:
        "Is the meeting on Friday? No presente com is, a pergunta coloca is antes do sujeito.",
    },
    {
      kind: "order",
      id: "wk-mail-a11",
      prompt: "Coloque o e-mail em ordem: assunto, abertura, motivo, pedido, agradecimento e despedida.",
      bank: [
        "Could you send it to me by Friday, please?",
        "Best regards, Ana",
        "Subject: Sales report for March",
        "Thanks a lot for your help.",
        "Hi, Tom. I hope you're well.",
        "I'm writing to ask about the report for March.",
      ],
      answer: [
        "Subject: Sales report for March",
        "Hi, Tom. I hope you're well.",
        "I'm writing to ask about the report for March.",
        "Could you send it to me by Friday, please?",
        "Thanks a lot for your help.",
        "Best regards, Ana",
      ],
      hint: "o assunto abre; a despedida fecha",
      explanation:
        "O e-mail abre com o assunto, cumprimenta, diz por que está escrevendo, faz o pedido com prazo, agradece e fecha com Best regards e o nome.",
    },
    {
      kind: "choice",
      id: "wk-mail-a12",
      prompt: "Qual é o assunto mais claro para pedir a fatura de março?",
      options: [
        "Subject: Invoice for March",
        "Subject: Hello",
        "Subject: Email",
      ],
      answer: 0,
      explanation:
        "Subject: Invoice for March. O assunto diz em poucas palavras sobre o que é o e-mail: a fatura de março.",
    },
  ],
  writing: {
    title: "Um e-mail curto para uma colega",
    situation:
      "Você precisa do relatório de vendas até sexta-feira para fechar uma apresentação. Escreva um e-mail curto para a Bia, que trabalha em outro escritório.",
    prompt:
      "Escreva um e-mail de 5 ou 6 linhas: assunto, saudação, motivo, um pedido educado com prazo e fechamento com assinatura. Use o checklist como guia.",
    minWords: 35,
    maxWords: 90,
    checklist: [
      {
        id: "subject",
        label: "Escreva um assunto com a ideia principal.",
        cue: "Comece com Subject: + poucas palavras. Ex.: Subject: Sales report for Friday.",
        patterns: ["\\bsubject\\s*:"],
      },
      {
        id: "greeting",
        label: "Cumprimente a pessoa.",
        cue: "Use Hi, Bia. / Dear Bia, / Good morning, Bia.",
        patterns: [
          "\\bhi\\b",
          "\\bhello\\b",
          "\\bdear\\b",
          "\\bgood morning\\b",
          "\\bgood afternoon\\b",
        ],
      },
      {
        id: "reason",
        label: "Diga por que você está escrevendo.",
        cue: "Use I'm writing to ask about… ou I'd like to….",
        patterns: [
          "\\bi(?:'m| am) writing to\\b",
          "\\bi(?:'m| am) writing (?:about|because|for)\\b",
          "\\bi am writing\\b",
          "\\bi(?:'d| would) like to\\b",
        ],
      },
      {
        id: "request",
        label: "Faça um pedido educado.",
        cue: "Use Could you send…, please? ou Can you…, please?",
        patterns: [
          "\\bcould you\\b",
          "\\bcan you\\b",
          "\\bwould you\\b",
          "\\bplease (?:send|share|check|confirm|review|prepare)\\b",
          "\\bi(?:'d| would) like you to\\b",
        ],
      },
      {
        id: "deadline",
        label: "Diga o prazo.",
        cue: "Use by Friday, by tomorrow ou as soon as possible.",
        patterns: [
          "\\bby (?:friday|monday|tuesday|wednesday|thursday|saturday|sunday|tomorrow|today|tonight|noon|midday|eod)\\b",
          "\\bby the end of\\b",
          "\\bby next (?:week|monday|friday)\\b",
          "\\bby (?:\\d{1,2}(?::\\d{2})?\\s*(?:am|pm)|\\d{1,2}(?:st|nd|rd|th)?\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)|(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+\\d{1,2}(?:st|nd|rd|th)?)\\b",
          "\\bas soon as possible\\b",
          "\\buntil (?:friday|monday|tuesday|wednesday|thursday|saturday|sunday|tomorrow)\\b",
        ],
      },
      {
        id: "closing",
        label: "Feche com uma despedida e assine.",
        cue: "Use Thanks a lot. / Best regards, + seu nome.",
        patterns: [
          "\\bbest regards\\b",
          "\\bkind regards\\b",
          "\\bregards\\b",
          "\\bthanks(?: a lot| so much| again)?\\b",
          "\\bthank you\\b",
          "\\bcheers\\b",
          "\\bhave a (?:great|good|nice) (?:day|week|weekend)\\b",
          "\\bsee you\\b",
        ],
      },
    ],
    phraseBank: [
      {
        heading: "Assunto",
        phrases: [
          { en: "Subject: Sales report for Friday", pt: "Assunto: Relatório de vendas para sexta" },
          { en: "Subject: Meeting on Monday", pt: "Assunto: Reunião na segunda" },
          { en: "Subject: Question about the schedule", pt: "Assunto: Dúvida sobre o cronograma" },
        ],
      },
      {
        heading: "Abrir",
        phrases: [
          { en: "Hi, Bia. I hope you're well.", pt: "Oi, Bia. Espero que você esteja bem." },
          { en: "Dear Bia, I hope you're well.", pt: "Prezada Bia, espero que você esteja bem." },
          { en: "Hi, Bia. How are you?", pt: "Oi, Bia. Como você está?" },
        ],
      },
      {
        heading: "Dizer o motivo",
        phrases: [
          { en: "I'm writing to ask about the sales report for March.", pt: "Estou escrevendo para perguntar sobre o relatório de vendas de março." },
          { en: "I'm writing to request the sales report.", pt: "Estou escrevendo para solicitar o relatório de vendas." },
          { en: "I'd like to ask for your help with the presentation.", pt: "Eu gostaria de pedir sua ajuda com a apresentação." },
        ],
      },
      {
        heading: "Fazer o pedido",
        phrases: [
          { en: "Could you send me the report by Friday, please?", pt: "Você poderia me enviar o relatório até sexta, por favor?" },
          { en: "Could you send me the figures for March?", pt: "Você poderia me enviar os números de março?" },
          { en: "Can you check the numbers, please?", pt: "Você pode conferir os números, por favor?" },
        ],
      },
      {
        heading: "Fechar",
        phrases: [
          { en: "Let me know if you have any questions.", pt: "Me avise se tiver alguma dúvida." },
          { en: "Thanks a lot for your help.", pt: "Muito obrigado pela ajuda." },
          { en: "Best regards,", pt: "Atenciosamente," },
          { en: "Have a great day!", pt: "Tenha um ótimo dia!" },
        ],
      },
    ],
    model:
      "Subject: Sales report for Friday\n\nHi, Bia. I hope you're well.\n\nI'm writing to ask about the sales report for March. Could you send me the report by Friday, please? I need it for a presentation on Monday.\n\nThanks a lot for your help.\n\nBest regards,\nCarla",
  },
  task: {
    title: "Seu próximo e-mail em cinco linhas",
    body:
      "Fale em voz alta um e-mail curto para um colega: assunto, saudação, motivo, um pedido com prazo e fechamento. Depois abra a escrita guiada e confira com o checklist.",
  },
};

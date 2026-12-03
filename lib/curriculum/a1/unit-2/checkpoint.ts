import type { Lesson } from "@/lib/curriculum/types";

export const checkpoint: Lesson = {
  slug: "checkpoint",
  number: 4,
  kind: "checkpoint",
  title: "Checkpoint — My day",
  subtitle: "A unidade inteira numa situação só",
  goal:
    "Contar o seu dia e o dia de outra pessoa de ponta a ponta, com horários, sem regra decorada.",
  minutes: 8,
  skills: ["gramatica", "escuta", "fala"],
  newWords: [],
  notebook: [
    {
      heading: "O que este checkpoint cobra",
      body: [
        "Só o que a unidade 2 ensinou: rotina com I, you, we e they, terceira pessoa com s, negativa e pergunta com do/does, horas e at/on/in.",
        "Não é prova de gramática. É uma situação: alguém pergunta do seu dia, você responde e depois conta o dia de outra pessoa.",
      ],
    },
    {
      heading: "Se errar, onde olhar",
      body: [
        "Errou o s do verbo? Volte à lição 2. Errou a hora ou a preposição? Volte à lição 3. Errou o bloco da rotina? Volte à lição 1.",
        "A dica de cada atividade aponta a lição. Use a dica antes de chutar: ela existe para isso.",
      ],
    },
  ],
  activities: [
    {
      kind: "choice",
      id: "cp-a1",
      prompt: "She ___ up at six.",
      options: ["wake", "wakes", "waking"],
      answer: 1,
      explanation:
        "Com she, o verbo ganha s: She wakes up at six. É a terceira pessoa da lição 2.",
    },
    {
      kind: "type",
      id: "cp-a2",
      prompt: "I ___ breakfast at seven.",
      answer: ["have"],
      hint: "bloco do café da manhã",
      explanation:
        "Com I, a forma base: I have breakfast at seven. O bloco é have breakfast.",
    },
    {
      kind: "build",
      id: "cp-a3",
      prompt: "Monte a negativa: “Ele não trabalha aos sábados.”",
      bank: ["He", "doesn't", "work", "on", "Saturdays", "don't", "works"],
      answer: ["He", "doesn't", "work", "on", "Saturdays"],
      explanation:
        "Com he, a negativa é doesn't e o verbo volta à base: He doesn't work on Saturdays.",
    },
    {
      kind: "choice",
      id: "cp-a4",
      prompt: "___ they work from home?",
      options: ["Do", "Does", "Are"],
      answer: 0,
      explanation:
        "Com they, a pergunta começa com Do: Do they work from home?",
    },
    {
      kind: "type",
      id: "cp-a5",
      prompt: "It's ___ o'clock. (7:00)",
      answer: ["seven"],
      explanation: "Hora cheia com o'clock: It's seven o'clock.",
    },
    {
      kind: "build",
      id: "cp-a6",
      prompt: "Monte a pergunta: “A que horas você começa a trabalhar?”",
      bank: ["What", "time", "do", "you", "start", "work", "does"],
      answer: ["What", "time", "do", "you", "start", "work"],
      explanation:
        "Rotina com you usa do: What time do you start work? O what time fica no começo.",
    },
    {
      kind: "type",
      id: "cp-a7",
      prompt: "Traduza para o inglês: “Ela estuda inglês todos os dias.”",
      answer: ["she studies english every day"],
      hint: "study com she",
      explanation:
        "Com she, study vira studies, e every day fecha a frase: She studies English every day.",
    },
    {
      kind: "choice",
      id: "cp-a8",
      prompt: "I finish work ___ six ___ the evening.",
      options: ["at / in", "in / at", "on / in"],
      answer: 0,
      explanation:
        "Hora com at e parte do dia com in: at six in the evening.",
    },
    {
      kind: "type",
      id: "cp-a9",
      prompt: "They ___ home at seven. (chegar em casa)",
      answer: ["get"],
      explanation:
        "O bloco é get home e com they o verbo fica na base: They get home at seven.",
    },
    {
      kind: "choice",
      id: "cp-a10",
      prompt: "Qual frase está certa?",
      options: [
        "He go to work by bus.",
        "He goes to work by bus.",
        "He gos to work by bus.",
      ],
      answer: 1,
      explanation:
        "Com he, go vira goes: He goes to work by bus. “Gos” não existe.",
    },
    {
      kind: "build",
      id: "cp-a11",
      prompt: "Monte a frase: “Eu normalmente vou dormir às onze.”",
      bank: ["I", "usually", "go", "to", "bed", "at", "eleven", "goes"],
      answer: ["I", "usually", "go", "to", "bed", "at", "eleven"],
      explanation:
        "A frequência vem antes do verbo: I usually go to bed at eleven.",
    },
    {
      kind: "type",
      id: "cp-a12",
      prompt: "Traduza para o inglês: “Eu não trabalho aos domingos.”",
      answer: ["i don't work on sundays", "i do not work on sundays"],
      explanation:
        "Com I, a negativa é don't e o verbo fica na base: I don't work on Sundays.",
    },
  ],
  task: {
    title: "Conte um dia inteiro",
    body:
      "Grave quarenta segundos contando o seu dia do começo ao fim e depois o dia de outra pessoa: “She wakes up at six. She starts work at nine.” Sem parar a gravação para corrigir — anote os erros e repita só as frases que travaram.",
  },
};

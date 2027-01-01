export type LevelCode = "A1" | "A2" | "B1" | "B2";

export type Skill =
  | "gramatica"
  | "vocabulario"
  | "escuta"
  | "leitura"
  | "escrita"
  | "fala";

export const skillLabels: Record<Skill, string> = {
  gramatica: "gramática",
  vocabulario: "vocabulário",
  escuta: "escuta",
  leitura: "leitura",
  escrita: "escrita",
  fala: "fala",
};

type ActivityBase = {
  /** Único dentro da lição. A revisão volta pela lição e pelo id. */
  id: string;
  /** O pedido da atividade, em português. */
  prompt: string;
  /** A correção que aparece depois da resposta. */
  explanation: string;
  /** Dica curta, opcional, antes da resposta. */
  hint?: string;
};

/** Escolher a alternativa certa pelo sentido. */
export type ChoiceActivity = ActivityBase & {
  kind: "choice";
  options: string[];
  /** Índice da alternativa certa. */
  answer: number;
};

/** Montar a frase tocando nas palavras do banco, na ordem certa. */
export type BuildActivity = ActivityBase & {
  kind: "build";
  /** Palavras do banco, na ordem em que aparecem. */
  bank: string[];
  /** A frase certa, palavra por palavra. */
  answer: string[];
};

/**
 * Digitar a resposta. Se `prompt` tiver `___`, o campo fica na lacuna;
 * sem `___`, o campo ocupa a linha inteira (tradução ou frase).
 */
export type TypeActivity = ActivityBase & {
  kind: "type";
  /** Formas aceitas: a comparação ignora caixa, ponto, hífen e espaço extra. */
  answer: string[];
};

/**
 * Ouvir o áudio e escrever o que ouviu. A comparação é a mesma de `type`,
 * então pontuação, contração escrita e maiúscula não são erro.
 */
export type DictationActivity = ActivityBase & {
  kind: "dictation";
  /** O que toca no áudio, em inglês. */
  audio: string;
  /** Formas aceitas para a transcrição. */
  answer: string[];
};

/**
 * Ordenar as falas de um diálogo. `bank` traz as falas embaralhadas e
 * `answer` é o diálogo na ordem certa.
 */
export type OrderActivity = ActivityBase & {
  kind: "order";
  /** Falas do diálogo fora de ordem. */
  bank: string[];
  /** O diálogo na ordem certa, fala por fala. */
  answer: string[];
};

/**
 * Responder em contexto: mostra a fala de outra pessoa e você escreve a
 * próxima. A comparação é a mesma de `type`.
 */
export type ContextActivity = ActivityBase & {
  kind: "context";
  /** O que a outra pessoa disse, em inglês. Também é o áudio da atividade. */
  context: string;
  /** Formas aceitas para a sua resposta. */
  answer: string[];
};

/**
 * Jogo de transformação: a frase de partida muda de forma — afirmativa,
 * negativa ou pergunta — e a pessoa escreve a frase transformada.
 */
export type TransformActivity = ActivityBase & {
  kind: "transform";
  /** A frase de partida, em inglês. */
  source: string;
  /** A forma que a frase transformada precisa ter. */
  target: "affirmative" | "negative" | "question";
  /** Formas aceitas: a comparação é a mesma de `type`. */
  answer: string[];
};

/**
 * Falar a frase no microfone. O navegador transcreve o que ouviu, e a
 * comparação aceita uma parte das palavras — transcrição nunca é exata.
 */
export type SpeakActivity = ActivityBase & {
  kind: "speak";
  /** A frase que a pessoa precisa falar. */
  audio: string;
  /** Parte das palavras que precisa sair para contar como certa (0–1). */
  minMatch?: number;
};

/** Uma fala de um trecho de reunião: quem fala e o que diz. */
export type MeetingLine = {
  speaker: string;
  text: string;
};

/**
 * Escutar um trecho de reunião com várias falas e responder uma pergunta
 * sobre o que foi dito. O áudio toca uma fala depois da outra.
 */
export type MeetingActivity = ActivityBase & {
  kind: "meeting";
  /** Título curto do áudio: “Daily stand-up”, “Planejamento”, “Reunião com o cliente”. */
  title: string;
  /** As falas, na ordem em que tocam. */
  lines: MeetingLine[];
  /** A pergunta sobre o que foi dito, em português. */
  question: string;
  options: string[];
  /** Índice da alternativa certa. */
  answer: number;
};

/** Uma frase da narrativa: o roteiro em português, uma pista e as formas aceitas. */
export type NarrativeLine = {
  /** O que a frase precisa dizer, em português. */
  cue: string;
  /** Palavras-guia em inglês, para montar a frase sem decorar. */
  hint: string;
  /** Formas aceitas: a comparação é a mesma de `type`. */
  answer: string[];
};

/**
 * Narrativa em cinco frases: a pessoa escreve uma história curta, uma frase
 * por linha, e cada frase é corrigida na hora, com a forma certa ao lado.
 */
export type NarrativeActivity = ActivityBase & {
  kind: "narrative";
  /** A situação da história, em uma ou duas frases. */
  scene: string;
  /** As cinco frases, na ordem em que a história acontece. */
  lines: NarrativeLine[];
};

/** O que a mensagem de convite faz: convida, aceita ou recusa. */
export type InviteMove = "invite" | "accept" | "decline";

/** Um item do checklist do convite: o que a mensagem precisa ter. */
export type InviteCheck = {
  /** Único dentro da atividade. */
  id: string;
  /** O que a mensagem precisa ter, em uma frase curta. */
  label: string;
  /** Como cumprir o item, com as formas que o checklist reconhece. */
  cue: string;
  /** Expressões regulares (sem barra e sem flag) que marcam o item como feito. */
  patterns: string[];
};

/**
 * Escrever uma mensagem de convite: fazer, aceitar ou recusar um convite.
 * O texto é livre e o checklist confere, no próprio texto, se cada parte
 * apareceu; quando falta alguma, a pessoa corrige só o que faltou.
 */
export type InviteActivity = ActivityBase & {
  kind: "invite";
  /** O que a mensagem faz: convida, aceita ou recusa. */
  move: InviteMove;
  /** A situação da mensagem, em uma ou duas frases. */
  situation: string;
  /** Mínimo de palavras para poder conferir. */
  minWords: number;
  /** O que a mensagem precisa ter. */
  checklist: InviteCheck[];
  /** Frases prontas para tocar e inserir no texto. */
  bank: { en: string; pt: string }[];
  /** Exemplos prontos, para comparar depois de conferir. */
  samples: string[];
};

export type Activity =
  | ChoiceActivity
  | BuildActivity
  | TypeActivity
  | DictationActivity
  | SpeakActivity
  | OrderActivity
  | ContextActivity
  | TransformActivity
  | MeetingActivity
  | NarrativeActivity
  | InviteActivity;

export type VocabularyItem = {
  term: string;
  translation: string;
  note?: string;
};

export type Example = {
  en: string;
  pt: string;
};

export type TheoryTable = {
  columns: string[];
  rows: string[][];
};

/** Um bloco do caderno da lição: apoio curto, fora do caminho da prática. */
export type NotebookSection = {
  heading: string;
  body: string[];
  table?: TheoryTable;
  examples?: Example[];
};

export type LessonTask = {
  title: string;
  body: string;
};

export type Lesson = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  /** O que a pessoa consegue fazer ao terminar, em uma frase. */
  goal: string;
  minutes: number;
  skills: Skill[];
  /** `checkpoint` fecha a unidade com o que ela ensinou. */
  kind?: "lesson" | "checkpoint";
  /** Palavras novas que entram na revisão espaçada. */
  newWords: VocabularyItem[];
  activities: Activity[];
  /** O caderno: aberto só por quem quer entender o porquê. */
  notebook?: NotebookSection[];
  task: LessonTask;
};

export type Unit = {
  level: LevelCode;
  slug: string;
  number: number;
  title: string;
  description: string;
  goal: string;
  lessons: Lesson[];
};

/** Uma unidade no índice do nível, mesmo quando ainda não foi escrita. */
export type UnitOutline = {
  slug: string;
  number: number;
  title: string;
  goal: string;
  /** Lições previstas na unidade, incluindo o checkpoint. */
  lessons: number;
  available: boolean;
};

export type LevelOutline = {
  code: LevelCode;
  label: string;
  summary: string;
  units: UnitOutline[];
};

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

export type Activity = ChoiceActivity | BuildActivity | TypeActivity;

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

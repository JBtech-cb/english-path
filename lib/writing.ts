/**
 * Escrita guiada: o texto é livre, mas passa por um checklist que o app
 * confere sozinho e por um banco de frases que entram no lugar do cursor.
 */

export type WritingChecklistItem = {
  id: string;
  /** O que o texto precisa ter, em uma frase curta. */
  label: string;
  /** Como cumprir o item, com as formas que o checklist reconhece. */
  cue: string;
  /** Expressões regulares (sem barra e sem flag) que marcam o item como feito. */
  patterns: string[];
};

export type WritingPhrase = {
  en: string;
  pt: string;
};

export type WritingPhraseGroup = {
  heading: string;
  phrases: WritingPhrase[];
};

export type WritingTask = {
  title: string;
  /** A situação real que pede o texto. */
  situation: string;
  /** O pedido em uma ou duas frases. */
  prompt: string;
  minWords: number;
  maxWords: number;
  checklist: WritingChecklistItem[];
  phraseBank: WritingPhraseGroup[];
  /** Um exemplo pronto, para comparar depois de escrever. */
  model: string;
};

/** O que fica salvo no aparelho depois que a pessoa confere a escrita. */
export type WritingRecord = {
  text: string;
  /** Ids dos itens do checklist encontrados no texto. */
  met: string[];
  total: number;
  doneAt: number;
};

export type WritingChecklistResult = {
  id: string;
  label: string;
  cue: string;
  met: boolean;
};

/**
 * Deixa o texto na forma em que o checklist procura as expressões: sem
 * diferença de maiúscula, com apóstrofo reto e espaço simples.
 */
export function normalizeWriting(text: string) {
  return text
    .replace(/[\u2018\u2019`\u00b4]/g, "'")
    .replace(/\u00a0/g, " ")
    .replace(/[\u2013\u2014]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Conta palavras de verdade: “—” sozinho ou espaço sobrando não contam. */
export function countWords(text: string) {
  return text
    .trim()
    .split(/\s+/)
    .filter((token) => /[a-z0-9à-ÿ]/i.test(token)).length;
}

/** Confere cada item do checklist no texto, na ordem em que os itens aparecem. */
export function evaluateChecklist(
  text: string,
  checklist: WritingChecklistItem[],
): WritingChecklistResult[] {
  const normalized = normalizeWriting(text);

  return checklist.map((item) => ({
    id: item.id,
    label: item.label,
    cue: item.cue,
    met: item.patterns.some((pattern) =>
      new RegExp(pattern, "i").test(normalized),
    ),
  }));
}

const DRAFT_PREFIX = "english-path:writing-draft:v1:";

/** Rascunho do texto, salvo enquanto a pessoa escreve. */
export function loadWritingDraft(key: string) {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(DRAFT_PREFIX + key) ?? "";
  } catch {
    return "";
  }
}

export function saveWritingDraft(key: string, text: string) {
  if (typeof window === "undefined") return;
  try {
    if (text.trim()) {
      window.localStorage.setItem(DRAFT_PREFIX + key, text);
    } else {
      window.localStorage.removeItem(DRAFT_PREFIX + key);
    }
  } catch {
    // Navegador em modo privado pode recusar; o texto continua na tela.
  }
}

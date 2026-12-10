import type { BuildActivity, TypeActivity } from "@/lib/curriculum/types";

/**
 * Compara respostas sem punir o que não é conteúdo:
 * maiúscula, ponto, hífen e espaço extra não contam como erro.
 */
export function normalizeAnswer(value: string) {
  return value
    .toLowerCase()
    .replace(/[\u2018\u2019`\u00b4]/g, "'")
    .replace(/[-\u2013\u2014]/g, " ")
    .replace(/[.,!?;:"()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Aceita qualquer uma das formas da lista. */
export function matchesAnswer(answer: string[], given: string) {
  const normalized = normalizeAnswer(given);
  if (!normalized) return false;
  return answer.some((option) => normalizeAnswer(option) === normalized);
}

export function isTypeCorrect(activity: TypeActivity, given: string) {
  return matchesAnswer(activity.answer, given);
}

export function isBuildCorrect(activity: BuildActivity, given: string[]) {
  return (
    normalizeAnswer(given.join(" ")) ===
    normalizeAnswer(activity.answer.join(" "))
  );
}

/**
 * O reconhecimento de fala devolve contração, número e pontuação de jeitos
 * diferentes ("I am" ou "I'm", "6" ou "six"). Antes de comparar, tudo vira
 * palavra solta na mesma forma.
 */
function expandContractions(value: string) {
  return value
    .replace(/[\u2018\u2019`\u00b4]/g, "'")
    .replace(/\bwon't\b/g, "will not")
    .replace(/\bcan't\b/g, "can not")
    .replace(/n't\b/g, " not")
    .replace(/'m\b/g, " am")
    .replace(/'re\b/g, " are")
    .replace(/'s\b/g, " is")
    .replace(/'ll\b/g, " will")
    .replace(/'ve\b/g, " have")
    .replace(/'d\b/g, " would");
}

const numberWords: Record<string, string> = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
  "10": "ten",
  "11": "eleven",
  "12": "twelve",
  "13": "thirteen",
  "14": "fourteen",
  "15": "fifteen",
  "16": "sixteen",
  "17": "seventeen",
  "18": "eighteen",
  "19": "nineteen",
  "20": "twenty",
  "30": "thirty",
  "40": "forty",
  "50": "fifty",
  "60": "sixty",
  "70": "seventy",
  "80": "eighty",
  "90": "ninety",
};

/** Palavras da fala transcrita, sem contração e com número escrito. */
export function speechWords(value: string) {
  return normalizeAnswer(expandContractions(value.toLowerCase()))
    .split(" ")
    .filter(Boolean)
    .map((word) => numberWords[word] ?? word);
}

export type SpeechMatchWord = { word: string; hit: boolean };

export type SpeechMatch = {
  total: number;
  matched: number;
  ok: boolean;
  words: SpeechMatchWord[];
};

/**
 * Compara o que o microfone ouviu com a frase alvo, palavra por palavra.
 * A transcrição erra acento, corta o fim e cola duas palavras, então
 * `minRatio` deixa uma parte sair fora — o padrão é 0.7.
 */
export function speechMatch(
  target: string,
  heard: string,
  minRatio = 0.7,
): SpeechMatch {
  const expected = speechWords(target);
  const spoken = speechWords(heard);
  const pool = [...spoken];

  const words = expected.map((word) => {
    const at = pool.indexOf(word);
    if (at >= 0) pool.splice(at, 1);
    return { word, hit: at >= 0 };
  });

  const matched = words.filter((word) => word.hit).length;
  const ratio = expected.length > 0 ? matched / expected.length : 0;

  return {
    total: expected.length,
    matched,
    ok: expected.length > 0 && ratio >= minRatio,
    words,
  };
}

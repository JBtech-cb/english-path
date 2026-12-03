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

export function isTypeCorrect(activity: TypeActivity, given: string) {
  const answer = normalizeAnswer(given);
  if (!answer) return false;
  return activity.answer.some(
    (option) => normalizeAnswer(option) === answer,
  );
}

export function isBuildCorrect(activity: BuildActivity, given: string[]) {
  return (
    normalizeAnswer(given.join(" ")) ===
    normalizeAnswer(activity.answer.join(" "))
  );
}

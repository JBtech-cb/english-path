import { publishedUnits } from "@/lib/curriculum";
import { lessonKey, type Progress } from "@/lib/progress";
import { survivalScenarios } from "@/lib/survival";
import { workKey, workMissions, workWritingKey } from "@/lib/work";

/** Chave do resultado do checkpoint adaptativo de uma unidade. */
export const ADAPTIVE_PREFIX = "checkpoint/adaptativo/";

/** Acerto mínimo no checkpoint adaptativo para o selo valer. */
export const ADAPTIVE_PASS_RATIO = 0.7;

/** Chave do resultado adaptativo. O A1 mantém a chave antiga, sem o nível. */
export function adaptiveKey(level: string, unitSlug: string) {
  const code = level.toLowerCase();
  return code === "a1"
    ? `${ADAPTIVE_PREFIX}${unitSlug}`
    : `${ADAPTIVE_PREFIX}${code}/${unitSlug}`;
}

/** Chave de um cenário de sobrevivência dentro do progresso. */
export function survivalKey(scenarioSlug: string) {
  return lessonKey("sobrevivencia", "cenarios", scenarioSlug);
}

export type Badge = {
  id: string;
  kind: "unit" | "survival" | "work";
  /** O começo da frase, sempre igual: "Eu consigo…". */
  label: string;
  /** O que a pessoa consegue fazer, completando "Eu consigo…". */
  text: string;
  href: string;
  /** Lições que desbloqueiam o selo quando todas estão fechadas. */
  keys: string[];
  /** Checkpoint adaptativo que também desbloqueia o selo, se aprovado. */
  checkpointKey?: string;
  /** Como desbloquear, quando o selo tem uma regra própria. */
  hint?: string;
};

const unitCanDo: Record<string, string> = {
  "a1/unidade-1": "me apresentar e dizer de onde eu sou.",
  "a1/unidade-2": "falar da minha rotina e do meu trabalho.",
  "a1/unidade-3": "descrever a minha casa e dizer onde estão as coisas.",
  "a1/unidade-4": "pedir comida e falar de quantidades.",
  "a1/unidade-5": "pedir informações e escolher como chegar a um lugar.",
  "a1/unidade-6": "contar o que aconteceu e o que eu vou fazer.",
  "a2/unidade-1": "contar o que eu fiz ontem e no fim de semana, do começo ao fim.",
  "a2/unidade-2": "fazer planos, convidar e aceitar ou recusar um convite.",
};

export const badges: Badge[] = [
  ...publishedUnits.map((unit) => ({
    id: `${unit.level.toLowerCase()}/${unit.slug}`,
    kind: "unit" as const,
    label: "Eu consigo…",
    text: unitCanDo[`${unit.level.toLowerCase()}/${unit.slug}`] ?? unit.goal,
    href: `/curriculo/${unit.level.toLowerCase()}/${unit.slug}`,
    keys: unit.lessons.map((lesson) =>
      lessonKey(unit.level, unit.slug, lesson.slug),
    ),
    checkpointKey: adaptiveKey(unit.level, unit.slug),
  })),
  ...survivalScenarios.map((scenario) => ({
    id: `sobrevivencia/${scenario.slug}`,
    kind: "survival" as const,
    label: "Eu consigo…",
    text: scenario.canDo,
    href: `/sobrevivencia/${scenario.slug}`,
    keys: [survivalKey(scenario.slug)],
  })),
  ...workMissions.map((mission) => ({
    id: `trabalho/${mission.slug}`,
    kind: "work" as const,
    label: "Eu consigo…",
    text: mission.canDo,
    href: `/trabalho/${mission.slug}`,
    keys: mission.writing
      ? [workKey(mission.slug), workWritingKey(mission.slug)]
      : [workKey(mission.slug)],
    hint: mission.writing
      ? "faça as atividades e a escrita"
      : "faça as atividades e a prática no microfone",
  })),
];

export function adaptivePassed(
  progress: Progress,
  level: string,
  unitSlug: string,
) {
  const record = progress.lessons[adaptiveKey(level, unitSlug)];
  return Boolean(
    record && record.total > 0 && record.best / record.total >= ADAPTIVE_PASS_RATIO,
  );
}

export function badgeEarned(badge: Badge, progress: Progress) {
  if (badge.keys.length > 0 && badge.keys.every((key) => progress.lessons[key])) {
    return true;
  }
  if (badge.checkpointKey) {
    const record = progress.lessons[badge.checkpointKey];
    if (
      record &&
      record.total > 0 &&
      record.best / record.total >= ADAPTIVE_PASS_RATIO
    ) {
      return true;
    }
  }
  return false;
}

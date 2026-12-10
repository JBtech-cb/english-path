import { publishedUnits } from "@/lib/curriculum";
import type { Lesson, Unit } from "@/lib/curriculum/types";

/** Um nó da trilha: uma lição ou o checkpoint que fecha a fase. */
export type TrailStep = {
  /** Mesma chave usada em `lib/progress` para saber se já foi fechada. */
  key: string;
  href: string;
  kind: "lesson" | "checkpoint";
  /** Número dentro da fase; o checkpoint usa 0. */
  number: number;
  title: string;
  subtitle: string;
  minutes: number;
  activities: number;
};

/** Uma fase da trilha: a unidade, com os nós em ordem. */
export type TrailUnit = {
  level: string;
  slug: string;
  number: number;
  title: string;
  goal: string;
  href: string;
  steps: TrailStep[];
};

function toStep(unit: Unit, lesson: Lesson): TrailStep {
  const level = unit.level.toLowerCase();

  return {
    key: `${level}/${unit.slug}/${lesson.slug}`,
    href: `/curriculo/${level}/${unit.slug}/${lesson.slug}`,
    kind: lesson.kind === "checkpoint" ? "checkpoint" : "lesson",
    number: lesson.number,
    title: lesson.title,
    subtitle: lesson.subtitle,
    minutes: lesson.minutes,
    activities: lesson.activities.length,
  };
}

/**
 * A trilha do que já está escrito. A ordem é a de `publishedUnits`:
 * dentro de cada fase, lição por lição, com o checkpoint no fim.
 */
export const trail: TrailUnit[] = publishedUnits.map((unit) => ({
  level: unit.level,
  slug: unit.slug,
  number: unit.number,
  title: unit.title,
  goal: unit.goal,
  href: `/curriculo/${unit.level.toLowerCase()}/${unit.slug}`,
  steps: unit.lessons.map((lesson) => toStep(unit, lesson)),
}));

export const trailTotals = {
  units: trail.length,
  steps: trail.reduce((total, unit) => total + unit.steps.length, 0),
  activities: trail.reduce(
    (total, unit) =>
      total +
      unit.steps.reduce((subtotal, step) => subtotal + step.activities, 0),
    0,
  ),
};

import type { Activity, Unit } from "@/lib/curriculum/types";

/** Um item do checkpoint adaptativo: a atividade e de qual lição ela veio. */
export type AdaptiveItem = {
  activity: Activity;
  lessonSlug: string;
  lessonTitle: string;
  role: "base" | "reforco";
};

/**
 * O plano de uma unidade: `base` é o diagnóstico fixo (duas atividades de
 * cada lição) e `reinforcements` são as atividades extras que entram quando
 * você erra, para treinar a mesma lição na hora.
 */
export type AdaptivePlan = {
  /** Nível em minúsculas, como no caminho da lição (ex.: "a2"). */
  level: string;
  unitSlug: string;
  unitTitle: string;
  base: AdaptiveItem[];
  reinforcements: AdaptiveItem[];
};

export const ADAPTIVE_BASE_PER_LESSON = 2;
export const ADAPTIVE_MAX_REINFORCEMENTS = 2;
export const ADAPTIVE_MAX_ITEMS = 14;
export const ADAPTIVE_PASS_RATIO = 0.7;

function spread<T>(list: T[], count: number): T[] {
  if (list.length <= count) return [...list];
  const picked: T[] = [];
  for (let index = 0; index < count; index += 1) {
    picked.push(list[Math.floor((index * list.length) / count)]);
  }
  return picked;
}

export function buildAdaptivePlan(unit: Unit): AdaptivePlan {
  const base: AdaptiveItem[] = [];
  const reinforcements: AdaptiveItem[] = [];

  for (const lesson of unit.lessons) {
    const items: AdaptiveItem[] = lesson.activities.map((activity) => ({
      activity,
      lessonSlug: lesson.slug,
      lessonTitle: lesson.title,
      role: "base",
    }));

    const chosen = spread(items, ADAPTIVE_BASE_PER_LESSON);
    const chosenIds = new Set(chosen.map((item) => item.activity.id));
    base.push(...chosen);

    for (const item of items) {
      if (!chosenIds.has(item.activity.id)) {
        reinforcements.push({ ...item, role: "reforco" });
      }
    }
  }

  return {
    level: unit.level.toLowerCase(),
    unitSlug: unit.slug,
    unitTitle: unit.title,
    base,
    reinforcements,
  };
}

/** Escolhe o próximo reforço da mesma lição, de preferência do mesmo tipo. */
export function pickReinforcement(
  plan: AdaptivePlan,
  lessonSlug: string,
  usedIds: Set<string>,
  kind: Activity["kind"],
): AdaptiveItem | undefined {
  const candidates = plan.reinforcements.filter(
    (item) =>
      item.lessonSlug === lessonSlug && !usedIds.has(item.activity.id),
  );
  if (candidates.length === 0) return undefined;

  return (
    candidates.find((item) => item.activity.kind === kind) ?? candidates[0]
  );
}

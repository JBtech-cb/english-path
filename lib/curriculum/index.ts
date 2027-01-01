import type {
  Lesson,
  LevelCode,
  LevelOutline,
  Unit,
} from "@/lib/curriculum/types";
import { a1Outline } from "./a1";
import { a2Outline } from "./a2";
import { unit1 as a2Unit1 } from "./a2/unit-1";
import { unit2 as a2Unit2 } from "./a2/unit-2";
import { unit1 } from "./a1/unit-1";
import { unit2 } from "./a1/unit-2";
import { unit3 } from "./a1/unit-3";
import { unit4 } from "./a1/unit-4";
import { unit5 } from "./a1/unit-5";
import { unit6 } from "./a1/unit-6";

/**
 * O currículo tem quatro níveis. O A1 está completo e o A2 começou;
 * as unidades planejadas aparecem no índice com `available: false`.
 */
export const levelOutlines: LevelOutline[] = [
  a1Outline,
  a2Outline,
  {
    code: "B1",
    label: "Intermediário",
    summary:
      "Tempos perfeitos e condicionais, com textos e áudios mais longos para ganhar leitura e escuta.",
    units: [],
  },
  {
    code: "B2",
    label: "Intermediário alto",
    summary:
      "Estruturas avançadas, phrasal verbs e registro. Conversa com fluidez sobre temas abstratos.",
    units: [],
  },
];

export const publishedUnits: Unit[] = [
  unit1,
  unit2,
  unit3,
  unit4,
  unit5,
  unit6,
  a2Unit1,
  a2Unit2,
];

function normalize(value: string) {
  return value.toLowerCase();
}

export function getLevelOutline(levelSlug: string): LevelOutline | undefined {
  return levelOutlines.find(
    (level) => normalize(level.code) === normalize(levelSlug),
  );
}

export function getLevelUnits(level: LevelCode): Unit[] {
  return publishedUnits.filter((unit) => unit.level === level);
}

export function getUnit(
  levelSlug: string,
  unitSlug: string,
): Unit | undefined {
  return publishedUnits.find(
    (unit) =>
      normalize(unit.level) === normalize(levelSlug) &&
      normalize(unit.slug) === normalize(unitSlug),
  );
}

export function getLesson(unit: Unit, lessonSlug: string): Lesson | undefined {
  return unit.lessons.find(
    (lesson) => normalize(lesson.slug) === normalize(lessonSlug),
  );
}

export function countActivities(unit: Unit): number {
  return unit.lessons.reduce(
    (total, lesson) => total + lesson.activities.length,
    0,
  );
}

export function lessonNeighbours(unit: Unit, lesson: Lesson) {
  const index = unit.lessons.findIndex((item) => item.slug === lesson.slug);
  return {
    previous: index > 0 ? unit.lessons[index - 1] : undefined,
    next:
      index >= 0 && index < unit.lessons.length - 1
        ? unit.lessons[index + 1]
        : undefined,
  };
}

/** Total de conteúdo já escrito, usado nas páginas de currículo e home. */
export function writtenContent() {
  const lessons = publishedUnits.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );
  const activities = publishedUnits.reduce(
    (total, unit) => total + countActivities(unit),
    0,
  );
  const words = publishedUnits.reduce(
    (total, unit) =>
      total +
      unit.lessons.reduce(
        (lessonTotal, lesson) => lessonTotal + lesson.newWords.length,
        0,
      ),
    0,
  );

  return { units: publishedUnits.length, lessons, activities, words };
}

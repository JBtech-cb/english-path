import type { LevelOutline, UnitOutline } from "@/lib/curriculum/types";
import { unit1 } from "./unit-1";
import { unit2 } from "./unit-2";

const plannedUnits: UnitOutline[] = [
  {
    slug: "unidade-3",
    number: 3,
    title: "My home",
    goal:
      "Descrever a casa com there is / there are, preposições de lugar e móveis.",
    lessons: 4,
    available: false,
  },
  {
    slug: "unidade-4",
    number: 4,
    title: "Food and shopping",
    goal: "Pedir comida, falar de quantidades e usar some, any e os contáveis.",
    lessons: 4,
    available: false,
  },
  {
    slug: "unidade-5",
    number: 5,
    title: "Getting around",
    goal:
      "Pedir informação, dar direções e falar do que você consegue fazer com can.",
    lessons: 4,
    available: false,
  },
  {
    slug: "unidade-6",
    number: 6,
    title: "Past and plans",
    goal:
      "Contar o que aconteceu com was / were e o que vai acontecer com going to. Fecha o A1.",
    lessons: 4,
    available: false,
  },
];

function outline(unit: typeof unit1): UnitOutline {
  return {
    slug: unit.slug,
    number: unit.number,
    title: unit.title,
    goal: unit.goal,
    lessons: unit.lessons.length,
    available: true,
  };
}

export const a1Outline: LevelOutline = {
  code: "A1",
  label: "Iniciante",
  summary:
    "Primeiras frases, presente simples e o vocabulário do dia a dia: casa, trabalho, comida e tempo.",
  units: [outline(unit1), outline(unit2), ...plannedUnits],
};

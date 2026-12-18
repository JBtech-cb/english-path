import type { Lesson } from "@/lib/curriculum/types";
import { bank } from "./bank";
import { hotel } from "./hotel";
import { market } from "./market";
import { pharmacy } from "./pharmacy";

/** Um cenário de sobrevivência: uma situação real, com o que você sai sabendo fazer. */
export type SurvivalScenario = Lesson & {
  /** Onde a situação acontece, em uma palavra. */
  place: string;
  /** O selo "eu consigo…" que o cenário desbloqueia. */
  canDo: string;
};

const scenarios: SurvivalScenario[] = [
  {
    ...market,
    place: "mercado",
    canDo: "comprar no mercado e perguntar o preço.",
  },
  {
    ...pharmacy,
    place: "farmácia",
    canDo: "pedir um remédio na farmácia e entender como tomar.",
  },
  {
    ...bank,
    place: "banco",
    canDo: "resolver o que preciso no banco, do caixa ao formulário.",
  },
  {
    ...hotel,
    place: "hotel",
    canDo: "fazer o check-in no hotel e perguntar sobre o quarto.",
  },
];

export const survivalScenarios = scenarios;

export const survivalTotals = {
  scenarios: scenarios.length,
  activities: scenarios.reduce(
    (total, scenario) => total + scenario.activities.length,
    0,
  ),
};

export function getScenario(slug: string): SurvivalScenario | undefined {
  return scenarios.find(
    (scenario) => scenario.slug.toLowerCase() === slug.toLowerCase(),
  );
}

export function scenarioNeighbours(scenario: SurvivalScenario) {
  const index = scenarios.findIndex((item) => item.slug === scenario.slug);
  return {
    previous: index > 0 ? scenarios[index - 1] : undefined,
    next: index >= 0 && index < scenarios.length - 1 ? scenarios[index + 1] : undefined,
  };
}

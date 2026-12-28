import type { LevelOutline } from "@/lib/curriculum/types";
import { unit1 } from "./unit-1";

export const a2Outline: LevelOutline = {
  code: "A2",
  label: "Básico",
  summary:
    "Passado, futuro e comparativos. Você passa a falar de rotina, planos e experiências sem travar.",
  units: [
    {
      slug: unit1.slug,
      number: unit1.number,
      title: unit1.title,
      goal: unit1.goal,
      lessons: unit1.lessons.length,
      available: true,
    },
    {
      slug: "unidade-2",
      number: 2,
      title: "Plans and invitations",
      goal: "Falar do futuro, fazer convites e aceitar ou recusar um convite.",
      lessons: 4,
      available: false,
    },
    {
      slug: "unidade-3",
      number: 3,
      title: "Compare and choose",
      goal: "Comparar coisas, recomendar e negociar preço e condições.",
      lessons: 4,
      available: false,
    },
    {
      slug: "unidade-4",
      number: 4,
      title: "Have you ever…?",
      goal: "Falar de experiências com o present perfect: o que você já fez e o que nunca fez.",
      lessons: 4,
      available: false,
    },
    {
      slug: "unidade-5",
      number: 5,
      title: "Ask, offer, complain",
      goal: "Pedir, oferecer ajuda e reclamar com educação em um atendimento.",
      lessons: 4,
      available: false,
    },
    {
      slug: "unidade-6",
      number: 6,
      title: "Longer sentences",
      goal: "Ligar ideias com conectores e contar histórias com frases mais longas.",
      lessons: 4,
      available: false,
    },
  ],
};

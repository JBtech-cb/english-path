import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit1: Unit = {
  level: "A2",
  slug: "unidade-1",
  number: 1,
  title: "What happened?",
  description:
    "O passado simples de verdade: contar o que você fez ontem e no fim de semana, negar e perguntar com did e ordenar uma história em cinco frases com conectores.",
  goal:
    "Ao terminar as quatro lições, você conta o que fez ontem e no último fim de semana, nega e pergunta com did e escreve uma história curta em cinco frases — abrindo o A2.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

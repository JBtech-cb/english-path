import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit6: Unit = {
  level: "A1",
  slug: "unidade-6",
  number: 6,
  title: "Past and plans",
  description:
    "Passado e planos: contar onde você estava e como foi com was e were, dizer o que havia com there was e there were, e falar o que vai fazer com going to.",
  goal:
    "Ao terminar as quatro lições, você conta o que aconteceu ontem, pergunta como foi e diz o que vai fazer amanhã ou na semana que vem — e fecha o A1.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

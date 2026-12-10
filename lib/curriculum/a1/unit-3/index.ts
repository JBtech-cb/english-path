import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit3: Unit = {
  level: "A1",
  slug: "unidade-3",
  number: 3,
  title: "My home",
  description:
    "A casa por dentro: o que existe em cada cômodo, onde cada coisa fica e como perguntar sobre a casa de outra pessoa. É aqui que o there is entra sem tradução de “tem”.",
  goal:
    "Ao terminar as quatro lições, você descreve a sua casa em uma conversa curta e entende a descrição da casa de outra pessoa.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

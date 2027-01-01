import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit2: Unit = {
  level: "A2",
  slug: "unidade-2",
  number: 2,
  title: "Plans and invitations",
  description:
    "O futuro dos planos: going to e o presente contínuo dos compromissos, convites com Would you like to e How about, aceitar com I'd love to e recusar com educação, com motivo e outra data.",
  goal:
    "Ao terminar as quatro lições, você fala do que vai fazer, diz o que já está marcado, faz um convite e aceita ou recusa por escrito — sem travar.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

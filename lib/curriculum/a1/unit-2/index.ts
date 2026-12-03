import type { Unit } from "@/lib/curriculum/types";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";
import { checkpoint } from "./checkpoint";

export const unit2: Unit = {
  level: "A1",
  slug: "unidade-2",
  number: 2,
  title: "My day",
  description:
    "O dia inteiro em inglês: acordar, trabalhar, estudar e dormir. A unidade instala o presente simples, que sustenta a rotina e a conversa de trabalho.",
  goal:
    "Ao terminar as três lições e o checkpoint, você conta o seu dia em frases curtas, pergunta o horário de outra pessoa e descreve a rotina de alguém.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

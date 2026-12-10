import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit4: Unit = {
  level: "A1",
  slug: "unidade-4",
  number: 4,
  title: "Food and shopping",
  description:
    "Comida e compra: pedir em um café, falar de quantidade sem contar tudo e perguntar o preço. É onde some, any, much e many entram com utilidade imediata.",
  goal:
    "Ao terminar as quatro lições, você faz um pedido completo em um café ou lanchonete e resolve uma compra simples no mercado.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

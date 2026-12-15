import type { Unit } from "@/lib/curriculum/types";
import { checkpoint } from "./checkpoint";
import { lesson1 } from "./lesson-1";
import { lesson2 } from "./lesson-2";
import { lesson3 } from "./lesson-3";

export const unit5: Unit = {
  level: "A1",
  slug: "unidade-5",
  number: 5,
  title: "Getting around",
  description:
    "Rua e transporte: chamar a atenção com educação, perguntar onde fica um lugar, entender uma direção e escolher como ir — ônibus, metrô, táxi ou a pé.",
  goal:
    "Ao terminar as quatro lições, você pergunta o caminho, entende a resposta e chega a um lugar usando o transporte que couber no seu dia.",
  lessons: [lesson1, lesson2, lesson3, checkpoint],
};

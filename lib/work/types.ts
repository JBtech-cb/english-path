import type { Lesson } from "@/lib/curriculum/types";
import type { WritingTask } from "@/lib/writing";

/** Uma missão de trabalho: atividades curtas e, às vezes, uma escrita no fim. */
export type WorkMission = Lesson & {
  /** Onde a situação acontece, em uma palavra. */
  place: string;
  /** O selo "eu consigo…" que a missão desbloqueia. */
  canDo: string;
  /** Parte do plano: 2 = Trabalho 2 (stand-up, reunião). Sem valor, é Trabalho 1. */
  part?: 1 | 2;
  /** Escrita guiada no fim. As missões de escuta e fala não têm escrita. */
  writing?: WritingTask;
};

import type { Lesson } from "@/lib/curriculum/types";
import type { WritingTask } from "@/lib/writing";

/** Uma missão de trabalho: atividades curtas e uma escrita guiada no fim. */
export type WorkMission = Lesson & {
  /** Onde a situação acontece, em uma palavra. */
  place: string;
  /** O selo "eu consigo…" que a missão desbloqueia. */
  canDo: string;
  writing: WritingTask;
};

import { lessonKey } from "@/lib/progress";
import { email } from "./email";
import { introduce } from "./introduce";
import { meeting } from "./meeting";
import { smallTalk } from "./small-talk";
import { standup } from "./standup";
import type { WorkMission } from "./types";

export type { WorkMission } from "./types";

/**
 * As cinco missões de trabalho: Trabalho 1 (se apresentar, conversa curta e
 * e-mail) e Trabalho 2 (daily stand-up e reunião).
 */
export const workMissions: WorkMission[] = [
  introduce,
  smallTalk,
  email,
  standup,
  meeting,
];

export const workTotals = {
  missions: workMissions.length,
  activities: workMissions.reduce(
    (total, mission) => total + mission.activities.length,
    0,
  ),
  checklist: workMissions.reduce(
    (total, mission) => total + (mission.writing?.checklist.length ?? 0),
    0,
  ),
  /** Trechos de reunião com áudio: escuta fala por fala. */
  meetingAudio: workMissions.reduce(
    (total, mission) =>
      total +
      mission.activities.filter((activity) => activity.kind === "meeting").length,
    0,
  ),
  /** Atividades de falar no microfone. */
  speaking: workMissions.reduce(
    (total, mission) =>
      total +
      mission.activities.filter((activity) => activity.kind === "speak").length,
    0,
  ),
};

/** Chave das atividades da missão, no mesmo formato das lições. */
export function workKey(slug: string) {
  return lessonKey("trabalho", "trabalho", slug);
}

/** Chave da escrita guiada: fica ao lado das atividades, com o sufixo /escrita. */
export function workWritingKey(slug: string) {
  return `${workKey(slug)}/escrita`;
}

export function getWorkMission(slug: string): WorkMission | undefined {
  return workMissions.find(
    (mission) => mission.slug.toLowerCase() === slug.toLowerCase(),
  );
}

export function workNeighbours(mission: WorkMission) {
  const index = workMissions.findIndex((item) => item.slug === mission.slug);
  return {
    previous: index > 0 ? workMissions[index - 1] : undefined,
    next:
      index >= 0 && index < workMissions.length - 1
        ? workMissions[index + 1]
        : undefined,
  };
}

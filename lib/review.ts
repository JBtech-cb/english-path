import { publishedUnits } from "@/lib/curriculum";
import type { Activity, Lesson, Unit } from "@/lib/curriculum/types";
import { survivalScenarios } from "@/lib/survival";
import { workMissions } from "@/lib/work";
import {
  isoDay,
  loadProgress,
  markDay,
  saveProgress,
  startOfToday,
  type Progress,
  type ReviewRecord,
} from "@/lib/progress";

/** Os cinco degraus: o intervalo cresce junto com o esquecimento. */
export const REVIEW_INTERVALS = [1, 3, 7, 16, 35];

const DAY = 24 * 60 * 60 * 1000;

/** Tamanho da revisão rápida: cabe em três minutos no ônibus. */
export const REVIEW_SESSION_SIZE = 10;

/** `a1/unidade-3/licao-1/u3l1-a4` — a mesma chave resolve a atividade. */
export function reviewKey(
  level: string,
  unitSlug: string,
  lessonSlug: string,
  activityId: string,
) {
  return `${level.toLowerCase()}/${unitSlug}/${lessonSlug}/${activityId}`;
}

export type ResolvedReview = {
  key: string;
  record: ReviewRecord;
  activity: Activity;
  lesson: Lesson;
  unit: Unit;
  href: string;
};

function resolve(key: string): Omit<ResolvedReview, "record"> | undefined {
  const parts = key.split("/");
  if (parts.length < 4) return undefined;

  const activityId = parts[parts.length - 1];
  const lessonSlug = parts[parts.length - 2];
  const unitSlug = parts[parts.length - 3];
  const level = parts[0];

  // Cenários de sobrevivência: sobrevivencia/cenarios/<cenário>/<atividade>.
  if (level === "sobrevivencia" && unitSlug === "cenarios") {
    const scenario = survivalScenarios.find((item) => item.slug === lessonSlug);
    const activity = scenario?.activities.find((item) => item.id === activityId);
    if (!scenario || !activity) return undefined;

    return {
      key,
      unit: {
        level: "A1",
        slug: "cenarios",
        number: 0,
        title: "Sobrevivência",
        description: "",
        goal: "",
        lessons: [],
      },
      lesson: scenario,
      activity,
      href: `/sobrevivencia/${scenario.slug}`,
    };
  }

  // Trabalho: trabalho/trabalho/<missão>/<atividade>.
  if (level === "trabalho" && unitSlug === "trabalho") {
    const mission = workMissions.find((item) => item.slug === lessonSlug);
    const activity = mission?.activities.find((item) => item.id === activityId);
    if (!mission || !activity) return undefined;

    return {
      key,
      unit: {
        level: "A1",
        slug: "trabalho",
        number: 0,
        title: "Trabalho",
        description: "",
        goal: "",
        lessons: [],
      },
      lesson: mission,
      activity,
      href: `/trabalho/${mission.slug}`,
    };
  }

  const unit = publishedUnits.find(
    (item) => item.level.toLowerCase() === level && item.slug === unitSlug,
  );
  const lesson = unit?.lessons.find((item) => item.slug === lessonSlug);
  const activity = lesson?.activities.find((item) => item.id === activityId);

  if (!unit || !lesson || !activity) return undefined;

  return {
    key,
    unit,
    lesson,
    activity,
    href: `/curriculo/${level}/${unitSlug}/${lessonSlug}`,
  };
}

/**
 * Agenda um item. Acertou: sobe um degrau e volta no próximo intervalo.
 * Errou: volta para o primeiro degrau e aparece amanhã, antes dos outros.
 */
export function scheduleReview(
  progress: Progress,
  key: string,
  correct: boolean,
  now = new Date(),
) {
  const previous = progress.reviews[key];
  const today = startOfToday(now);

  if (correct) {
    const step = Math.min((previous?.step ?? -1) + 1, REVIEW_INTERVALS.length - 1);
    progress.reviews[key] = {
      step,
      due: today + REVIEW_INTERVALS[step] * DAY,
      lapses: previous?.lapses ?? 0,
      seenAt: now.getTime(),
    };
    return progress.reviews[key];
  }

  progress.reviews[key] = {
    step: 0,
    due: today + REVIEW_INTERVALS[0] * DAY,
    lapses: (previous?.lapses ?? 0) + 1,
    seenAt: now.getTime(),
  };
  return progress.reviews[key];
}

/**
 * Fecha a lição: todo item que apareceu entra na fila. O que foi acertado de
 * primeira cai no intervalo de 1 dia; o que foi errado também, mas marcado
 * como lapso, então volta na frente.
 */
export function recordLessonReviews(
  level: string,
  unitSlug: string,
  lesson: Lesson,
  firstPass: Record<string, boolean>,
) {
  if (typeof window === "undefined") return;

  const progress = loadProgress();
  let changed = false;

  for (const activity of lesson.activities) {
    if (!(activity.id in firstPass)) continue;
    scheduleReview(
      progress,
      reviewKey(level, unitSlug, lesson.slug, activity.id),
      firstPass[activity.id],
    );
    changed = true;
  }

  if (changed) saveProgress(progress);
}

/** Corrige um item dentro da sessão de revisão e salva. */
export function gradeReview(key: string, correct: boolean) {
  if (typeof window === "undefined") return;

  const progress = loadProgress();
  scheduleReview(progress, key, correct);
  markDay(progress);
  saveProgress(progress);
}

/** Tudo o que está para voltar hoje ou já atrasado, do mais fraco ao mais forte. */
export function dueReviews(progress: Progress, now = new Date()): ResolvedReview[] {
  const today = startOfToday(now);
  const due: ResolvedReview[] = [];

  for (const [key, record] of Object.entries(progress.reviews)) {
    if (record.due > today) continue;

    const resolved = resolve(key);
    if (!resolved) continue;

    due.push({ ...resolved, record });
  }

  return due.sort((a, b) => {
    if (a.record.due !== b.record.due) return a.record.due - b.record.due;
    if (a.record.step !== b.record.step) return a.record.step - b.record.step;
    return b.record.lapses - a.record.lapses;
  });
}

export function countDue(progress: Progress, now = new Date()) {
  return dueReviews(progress, now).length;
}

/** A fila da sessão: os primeiros da lista, sem repetir a mesma frase. */
export function reviewQueue(
  progress: Progress,
  now = new Date(),
  limit = REVIEW_SESSION_SIZE,
) {
  const seen = new Set<string>();
  const queue: ResolvedReview[] = [];

  for (const item of dueReviews(progress, now)) {
    const signature = `${item.lesson.slug}:${item.activity.kind}:${item.activity.prompt}`;
    if (seen.has(signature)) continue;
    seen.add(signature);
    queue.push(item);
    if (queue.length >= limit) break;
  }

  return queue;
}

export type ReviewGlimpse = {
  day: number;
  label: string;
  count: number;
};

/** Quantos itens voltam em cada um dos próximos dias, para a tela de revisão. */
export function upcomingReviews(
  progress: Progress,
  now = new Date(),
  days = 5,
): ReviewGlimpse[] {
  const today = startOfToday(now);
  const rows: ReviewGlimpse[] = [];

  for (let offset = 1; offset <= days; offset += 1) {
    const from = today + offset * DAY;
    const to = from + DAY;
    const count = Object.values(progress.reviews).filter(
      (record) => record.due >= from && record.due < to,
    ).length;

    const date = new Date(from);
    rows.push({
      day: offset,
      label:
        offset === 1
          ? "amanhã"
          : `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`,
      count,
    });
  }

  return rows;
}

/** Resumo do dia, usado na trilha e no cabeçalho. */
export function reviewSummary(progress: Progress, now = new Date()) {
  return {
    due: countDue(progress, now),
    tracked: Object.keys(progress.reviews).length,
    today: isoDay(now),
  };
}

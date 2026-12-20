import type { WritingRecord } from "@/lib/writing";

export type LessonRecord = {
  /** Melhor número de acertos de primeira. */
  best: number;
  total: number;
  doneAt: number;
};

export type ReviewRecord = {
  /** Degrau do intervalo de 1, 3, 7, 16 e 35 dias. */
  step: number;
  /** Quando o item volta, em meia-noite local (milissegundos). */
  due: number;
  /** Quantas vezes o item já foi errado. */
  lapses: number;
  /** Última vez que apareceu, para não repetir na mesma sessão. */
  seenAt?: number;
};

export type Progress = {
  version: 1;
  lessons: Record<string, LessonRecord>;
  /** Dias com pelo menos uma lição fechada, no formato aaaa-mm-dd. */
  days: string[];
  /** Fila da revisão espaçada: chave da atividade → quando ela volta. */
  reviews: Record<string, ReviewRecord>;
  /** Escritas guiadas conferidas: chave da missão → texto e checklist. */
  writings?: Record<string, WritingRecord>;
};

export const PROGRESS_STORAGE_KEY = "english-path:progress:v1";

const STORAGE_KEY = PROGRESS_STORAGE_KEY;

function emptyProgress(): Progress {
  return { version: 1, lessons: {}, days: [], reviews: {}, writings: {} };
}

export function lessonKey(level: string, unitSlug: string, lessonSlug: string) {
  return `${level.toLowerCase()}/${unitSlug}/${lessonSlug}`;
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return emptyProgress();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();

    const parsed = JSON.parse(raw) as Partial<Progress>;
    if (parsed.version !== 1) return emptyProgress();

    return {
      version: 1,
      lessons: parsed.lessons ?? {},
      days: Array.isArray(parsed.days) ? parsed.days : [],
      reviews: parsed.reviews ?? {},
      writings: parsed.writings ?? {},
    };
  } catch {
    return emptyProgress();
  }
}

/** Lê um texto salvo (cópia de segurança) e devolve um progresso válido. */
export function parseProgress(raw: string): Progress | null {
  try {
    const parsed = JSON.parse(raw) as Partial<Progress>;
    if (!parsed || parsed.version !== 1) return null;

    return {
      version: 1,
      lessons: parsed.lessons ?? {},
      days: Array.isArray(parsed.days) ? parsed.days.filter((day) => typeof day === "string") : [],
      reviews: parsed.reviews ?? {},
      writings: parsed.writings ?? {},
    };
  } catch {
    return null;
  }
}

/** Junta duas cópias sem perder o melhor de cada lição: serve para importar. */
export function mergeProgress(base: Progress, incoming: Progress): Progress {
  const lessons: Progress["lessons"] = { ...base.lessons };

  for (const [key, record] of Object.entries(incoming.lessons)) {
    const previous = lessons[key];
    if (!previous) {
      lessons[key] = record;
      continue;
    }
    lessons[key] = {
      best: Math.max(previous.best, record.best),
      total: Math.max(previous.total, record.total),
      doneAt: Math.max(previous.doneAt, record.doneAt),
    };
  }

  const reviews: Progress["reviews"] = { ...base.reviews };
  for (const [key, record] of Object.entries(incoming.reviews)) {
    const previous = reviews[key];
    if (!previous) {
      reviews[key] = record;
      continue;
    }
    reviews[key] = {
      step: Math.max(previous.step, record.step),
      due: Math.max(previous.due, record.due),
      lapses: Math.max(previous.lapses, record.lapses),
      seenAt: Math.max(previous.seenAt ?? 0, record.seenAt ?? 0),
    };
  }

  const writings: Record<string, WritingRecord> = { ...(base.writings ?? {}) };
  for (const [key, record] of Object.entries(incoming.writings ?? {})) {
    const previous = writings[key];
    if (
      !previous ||
      record.met.length > previous.met.length ||
      (record.met.length === previous.met.length && record.doneAt > previous.doneAt)
    ) {
      writings[key] = record;
    }
  }

  return {
    version: 1,
    lessons,
    days: Array.from(new Set([...base.days, ...incoming.days])).sort(),
    reviews,
    writings,
  };
}

/** Texto para baixar como cópia de segurança do progresso. */
export function exportProgress(now = new Date()) {
  return JSON.stringify(
    { ...loadProgress(), exportedAt: now.toISOString() },
    null,
    2,
  );
}

/** Restaura uma cópia: junta com o que já existe e salva. */
export function importProgress(raw: string) {
  const incoming = parseProgress(raw);
  if (!incoming) return null;

  const merged = mergeProgress(loadProgress(), incoming);
  saveProgress(merged);
  return merged;
}

export function saveProgress(progress: Progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Navegador em modo privado pode recusar; a lição continua valendo.
  }
}

export function isoDay(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Meia-noite de hoje, em milissegundos: a revisão conta por dia, não por hora. */
export function startOfToday(now = new Date()) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

/** Marca o dia de hoje como dia estudado (lição ou revisão). */
export function markDay(progress: Progress, now = new Date()) {
  const today = isoDay(now);
  if (!progress.days.includes(today)) {
    progress.days.push(today);
    progress.days.sort();
  }
}

export function recordLesson(key: string, best: number, total: number) {
  const progress = loadProgress();
  const previous = progress.lessons[key];

  progress.lessons[key] = {
    best: Math.max(best, previous?.best ?? 0),
    total,
    doneAt: Date.now(),
  };

  markDay(progress);

  saveProgress(progress);
}

/**
 * Salva a escrita conferida: guarda o texto e a nota do checklist como lição
 * fechada, para o selo da missão valer.
 */
export function recordWriting(
  key: string,
  text: string,
  met: string[],
  total: number,
) {
  const progress = loadProgress();
  const previous = progress.lessons[key];
  const now = Date.now();

  progress.writings = { ...(progress.writings ?? {}), [key]: { text, met, total, doneAt: now } };
  progress.lessons[key] = {
    best: Math.max(met.length, previous?.best ?? 0),
    total,
    doneAt: now,
  };

  markDay(progress);
  saveProgress(progress);
}

/** Dias seguidos, com uma folga: um dia perdido não zera a sequência. */
export function streakDays(days: string[], today = new Date()) {
  const studied = new Set(days);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Hoje ainda pode ser estudado: a sequência conta até ontem sem punir.
  if (!studied.has(isoDay(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  let skip = 1;

  while (streak < 3650) {
    if (studied.has(isoDay(cursor))) {
      streak += 1;
    } else if (skip > 0) {
      skip -= 1;
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

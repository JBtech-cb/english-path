"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Activity, Lesson } from "@/lib/curriculum/types";
import { lessonKey, recordLesson } from "@/lib/progress";
import { ActivityView, activityKindLabel, answerText } from "./activities";
import { PenCheck } from "./pen-check";

type LessonPlayerProps = {
  lesson: Lesson;
  level: string;
  unitSlug: string;
  unitHref: string;
  nextHref?: string;
  nextTitle?: string;
};

type Result = { correct: boolean; explanation: string } | null;

export function LessonPlayer({
  lesson,
  level,
  unitSlug,
  unitHref,
  nextHref,
  nextTitle,
}: LessonPlayerProps) {
  const key = lessonKey(level, unitSlug, lesson.slug);
  const [queue, setQueue] = useState<Activity[]>(lesson.activities);
  const [cursor, setCursor] = useState(0);
  const [result, setResult] = useState<Result>(null);
  const [firstPass, setFirstPass] = useState<Record<string, boolean>>({});
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [pass, setPass] = useState<0 | 1>(0);
  const [finished, setFinished] = useState(false);

  const activity = queue[cursor];
  const total = queue.length;
  const firstTryCorrect = Object.values(firstPass).filter(Boolean).length;
  const totalFirst = lesson.activities.length;

  function submit(correct: boolean) {
    if (!activity || result) return;

    setResult({ correct, explanation: activity.explanation });

    if (pass === 0) {
      setFirstPass((previous) =>
        activity.id in previous
          ? previous
          : { ...previous, [activity.id]: correct },
      );
      if (!correct) {
        setMistakes((previous) =>
          previous.includes(activity.id)
            ? previous
            : [...previous, activity.id],
        );
      }
    }
  }

  function advance() {
    if (!result) return;

    if (cursor + 1 < total) {
      setCursor(cursor + 1);
      setResult(null);
      return;
    }

    if (pass === 0 && mistakes.length > 0) {
      const retry = lesson.activities.filter((item) =>
        mistakes.includes(item.id),
      );
      setQueue(retry);
      setCursor(0);
      setPass(1);
      setResult(null);
      return;
    }

    setFinished(true);
  }

  function restart() {
    setQueue(lesson.activities);
    setCursor(0);
    setResult(null);
    setFirstPass({});
    setMistakes([]);
    setPass(0);
    setFinished(false);
  }

  useEffect(() => {
    if (finished) recordLesson(key, firstTryCorrect, totalFirst);
  }, [finished, key, firstTryCorrect, totalFirst]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" || !result) return;

      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }

      event.preventDefault();

      if (cursor + 1 < queue.length) {
        setCursor(cursor + 1);
        setResult(null);
        return;
      }

      if (pass === 0 && mistakes.length > 0) {
        setQueue(
          lesson.activities.filter((item) => mistakes.includes(item.id)),
        );
        setCursor(0);
        setPass(1);
        setResult(null);
        return;
      }

      setFinished(true);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [result, cursor, queue.length, pass, mistakes, lesson.activities]);

  if (finished) {
    return (
      <FinishedScreen
        lesson={lesson}
        firstTryCorrect={firstTryCorrect}
        mistakes={mistakes}
        total={totalFirst}
        unitHref={unitHref}
        nextHref={nextHref}
        nextTitle={nextTitle}
        onRestart={restart}
      />
    );
  }

  if (!activity) return null;

  const shown = Math.min(cursor + 1, total);
  const correctAnswer = result && !result.correct ? answerText(activity) : null;

  return (
    <div>
      <div className="border-b border-line pb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-[0.7rem] text-muted">
          <span aria-live="polite">
            {pass === 0 ? "lição" : "revisão dos erros"} — atividade {shown} de{" "}
            {total}
          </span>
          <Link
            href={unitHref}
            className="underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            sair
          </Link>
        </div>

        <div className="mt-3 flex gap-1" aria-hidden>
          {Array.from({ length: total }).map((_, index) => (
            <span
              key={index}
              className={`h-1 flex-1 ${
                index < cursor
                  ? "bg-ink"
                  : index === cursor
                    ? "bg-marker"
                    : "bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <div key={`${pass}-${cursor}`} className="panel mt-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <span className="font-mono text-[0.7rem] text-muted">
            {activityKindLabel[activity.kind]}
          </span>
          {activity.hint && !result ? (
            <HintButton hint={activity.hint} />
          ) : null}
        </div>

        <div className="mt-4">
          <ActivityView
            activity={activity}
            locked={result !== null}
            onSubmit={submit}
          />
        </div>
      </div>

      {result ? (
        <div
          aria-live="polite"
          className={`mt-4 border-l-2 pl-4 ${
            result.correct ? "border-ink" : "border-pen"
          }`}
        >
          {result.correct ? (
            <p className="flex items-center gap-2 font-mono text-[0.7rem] text-ink">
              <PenCheck /> correto
            </p>
          ) : (
            <p className="font-mono text-[0.7rem] text-pen">ainda não</p>
          )}

          <p className="mt-1.5 max-w-[38rem] text-[0.9rem] leading-relaxed text-muted">
            {result.explanation}
          </p>

          {correctAnswer ? (
            <p className="mt-2 font-mono text-[0.8rem] leading-relaxed text-ink">
              resposta: {correctAnswer}
            </p>
          ) : null}

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={advance}
              className="btn-solid px-5 py-2 text-[0.8rem]"
            >
              continuar
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function HintButton({ hint }: { hint: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-[24rem]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="font-mono text-[0.7rem] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
      >
        {open ? "fechar a dica" : "dica"}
      </button>
      {open ? (
        <p className="mt-2 border-l-2 border-marker pl-3 text-[0.85rem] leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function FinishedScreen({
  lesson,
  firstTryCorrect,
  mistakes,
  total,
  unitHref,
  nextHref,
  nextTitle,
  onRestart,
}: {
  lesson: Lesson;
  firstTryCorrect: number;
  mistakes: string[];
  total: number;
  unitHref: string;
  nextHref?: string;
  nextTitle?: string;
  onRestart: () => void;
}) {
  const missed = lesson.activities.filter((item) =>
    mistakes.includes(item.id),
  );

  return (
    <div className="panel p-6 sm:p-8">
      <p className="label">
        {lesson.kind === "checkpoint" ? "checkpoint fechado" : "lição fechada"}
      </p>

      <p className="mt-3 font-display text-4xl font-semibold tracking-tighter sm:text-5xl">
        {firstTryCorrect} de {total}
      </p>
      <p className="mt-1 font-mono text-[0.7rem] text-muted">
        certas de primeira
      </p>

      <p className="mt-4 max-w-[36rem] text-[0.95rem] leading-relaxed text-muted">
        {firstTryCorrect === total
          ? "Tudo de primeira. A próxima lição conta com isto fechado."
          : "As que você errou voltaram e ficaram salvas para voltar amanhã na revisão."}
      </p>

      {missed.length > 0 ? (
        <div className="mt-6 border-t border-line pt-4">
          <p className="label">voltam na revisão</p>
          <ul className="mt-2 space-y-1.5">
            {missed.map((item) => (
              <li
                key={item.id}
                className="text-[0.875rem] leading-relaxed text-muted"
              >
                {item.prompt}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {lesson.newWords.length > 0 ? (
        <div className="mt-6 border-t border-line pt-4">
          <p className="label">palavras da lição</p>
          <dl className="mt-2 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {lesson.newWords.map((item) => (
              <div
                key={item.term}
                className="flex items-baseline justify-between gap-4 border-b border-line py-1.5"
              >
                <dt className="font-mono text-[0.8rem] text-ink">
                  {item.term}
                </dt>
                <dd className="text-right text-[0.8rem] text-muted">
                  {item.translation}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {nextHref ? (
          <Link href={nextHref} className="btn-solid">
            próxima: {nextTitle}
          </Link>
        ) : (
          <Link href={unitHref} className="btn-solid">
            voltar para a unidade
          </Link>
        )}
        <button type="button" onClick={onRestart} className="btn-outline">
          recomeçar
        </button>
      </div>
    </div>
  );
}

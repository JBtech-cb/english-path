"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { loadProgress, streakDays, type Progress } from "@/lib/progress";
import { countDue } from "@/lib/review";
import type { TrailStep, TrailUnit } from "@/lib/path";

type Status = "done" | "current" | "locked";

const emptyProgress: Progress = {
  version: 1,
  lessons: {},
  days: [],
  reviews: {},
};

function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M4 13.5 9 18.5 20 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="5"
        y="10.5"
        width="14"
        height="9"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Trail({ units }: { units: TrailUnit[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const saved = progress ?? emptyProgress;
  const steps = units.flatMap((unit) => unit.steps);
  const total = steps.length;

  const doneCount = steps.filter((step) => saved.lessons[step.key]).length;
  const nextIndex = steps.findIndex((step) => !saved.lessons[step.key]);
  const current = nextIndex >= 0 ? steps[nextIndex] : undefined;
  const streak = streakDays(saved.days);
  const percent = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const due = countDue(saved);

  function statusOf(step: TrailStep): Status {
    if (saved.lessons[step.key]) return "done";
    if (nextIndex === -1) return "locked";
    return steps[nextIndex] === step ? "current" : "locked";
  }

  return (
    <div className="mt-9">
      <div className="rounded-3xl border-2 border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
              seu caminho
            </p>
            <p className="mt-2 font-display text-5xl font-semibold tracking-tight">
              {doneCount}
              <span className="text-muted">/{total}</span>
            </p>
            <p className="mt-1 text-sm text-muted">lições concluídas</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-leaf-soft px-3.5 py-2 text-sm font-semibold text-leaf-dark">
              {percent}% do caminho
            </span>
            <span className="rounded-full bg-sun-soft px-3.5 py-2 text-sm font-semibold text-sun-dark">
              {streak > 0
                ? `${streak} ${streak === 1 ? "dia" : "dias"} seguidos`
                : "comece a sequência hoje"}
            </span>
          </div>
        </div>

        <div
          className="mt-6 h-3 w-full overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={doneCount}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label="Lições concluídas"
        >
          <div
            className="h-full rounded-full bg-leaf transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>

        {due > 0 ? (
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border-2 border-sun bg-sun-soft p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-wider text-sun-dark">
                revisão de hoje
              </p>
              <p className="mt-1 text-[0.95rem] leading-relaxed">
                {due === 1
                  ? "1 frase voltou e está esperando."
                  : `${due} frases voltaram e estão esperando.`}{" "}
                <span className="text-muted">São três minutos.</span>
              </p>
            </div>
            <Link href="/revisao" className="btn-solid shrink-0 px-5 py-2.5 text-[0.85rem]">
              Revisar agora
            </Link>
          </div>
        ) : null}

        {current ? (
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={current.href} className="btn-solid w-full sm:w-auto">
              {current.kind === "checkpoint"
                ? "Abrir o checkpoint"
                : `Continuar na lição ${String(current.number).padStart(2, "0")}`}
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-semibold text-ink">{current.title}</span> —{" "}
              {current.subtitle}
            </p>
          </div>
        ) : (
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Tudo o que está escrito já foi concluído. As próximas fases entram
            assim que forem publicadas — e refazer uma lição nunca apaga o que
            você fez.
          </p>
        )}
      </div>

      {units.map((unit) => {
        const unitDone = unit.steps.filter(
          (step) => saved.lessons[step.key],
        ).length;
        const complete = unitDone === unit.steps.length;

        return (
          <section
            key={`${unit.level}/${unit.slug}`}
            className="mt-10"
            aria-label={`Fase ${unit.level} ${unit.number}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink px-5 py-4 text-paper">
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-paper/60">
                  {unit.level} · fase {String(unit.number).padStart(2, "0")}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold tracking-tight">
                  {unit.title}
                </h2>
              </div>
              <span className="rounded-full bg-paper/15 px-3 py-1.5 font-mono text-[0.7rem]">
                {complete ? "fase concluída" : `${unitDone} de ${unit.steps.length}`}
              </span>
            </div>

            <div className="relative mt-4">
              <span
                aria-hidden
                className="absolute bottom-10 left-[38px] top-10 w-1 rounded-full bg-line"
              />

              <ol className="relative space-y-3">
                {unit.steps.map((step) => {
                  const status = statusOf(step);
                  const isCheckpoint = step.kind === "checkpoint";

                  const circle =
                    status === "done"
                      ? "bg-leaf text-white"
                      : status === "current"
                        ? "bg-sun text-ink"
                        : "border-2 border-line bg-paper text-muted";

                  const card =
                    status === "done"
                      ? "border-leaf bg-leaf-soft/60 hover:border-leaf-dark"
                      : status === "current"
                        ? "border-sun bg-sun-soft ring-4 ring-sun/20 hover:border-sun-dark"
                        : "border-line bg-surface";

                  const inner = (
                    <>
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold ${circle}`}
                      >
                        {status === "done" ? (
                          <CheckIcon />
                        ) : status === "locked" ? (
                          <LockIcon className="h-4 w-4" />
                        ) : isCheckpoint ? (
                          "★"
                        ) : (
                          String(step.number).padStart(2, "0")
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold leading-tight tracking-tight">
                          {isCheckpoint
                            ? `Checkpoint da fase ${unit.level} ${String(unit.number).padStart(2, "0")}`
                            : `Lição ${String(step.number).padStart(2, "0")} — ${step.title}`}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {step.subtitle}
                        </span>
                        <span className="mt-1.5 block font-mono text-[0.65rem] uppercase tracking-wide text-muted">
                          {step.activities} atividades · {step.minutes} min
                        </span>
                      </span>

                      {status === "current" ? (
                        <span className="hidden shrink-0 rounded-full bg-ink px-4 py-2 font-mono text-[0.65rem] text-paper sm:inline">
                          começar →
                        </span>
                      ) : status === "done" ? (
                        <span className="hidden shrink-0 rounded-full bg-leaf px-4 py-2 font-mono text-[0.65rem] text-white sm:inline">
                          refazer
                        </span>
                      ) : null}
                    </>
                  );

                  return (
                    <li key={step.key}>
                      {status === "locked" ? (
                        <div
                          className={`flex items-center gap-4 rounded-2xl border-2 p-3.5 opacity-70 sm:p-4 ${card}`}
                          aria-label={`${step.title} — ainda bloqueada`}
                        >
                          {inner}
                        </div>
                      ) : (
                        <Link
                          href={step.href}
                          className={`flex items-center gap-4 rounded-2xl border-2 p-3.5 transition sm:p-4 ${card}`}
                        >
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        );
      })}
    </div>
  );
}

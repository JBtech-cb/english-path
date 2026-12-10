"use client";

import { useEffect, useState } from "react";
import { loadProgress, type Progress } from "@/lib/progress";
import { REVIEW_INTERVALS, reviewSummary, upcomingReviews } from "@/lib/review";

export function ReviewPlan() {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  if (!progress) {
    return (
      <div className="panel mt-6 p-5">
        <p className="label">lendo a fila salva neste aparelho</p>
      </div>
    );
  }

  const summary = reviewSummary(progress);
  const upcoming = upcomingReviews(progress);
  const steps = REVIEW_INTERVALS.map((days, index) => ({
    days,
    count: Object.values(progress.reviews).filter(
      (record) => record.step === index,
    ).length,
  }));

  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="panel p-5">
          <p className="label">para hoje</p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
            {summary.due}
          </p>
          <p className="mt-1 text-sm text-muted">
            {summary.due === 0 ? "fila vazia" : "itens esperando"}
          </p>
        </div>
        <div className="panel p-5">
          <p className="label">no acompanhamento</p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
            {summary.tracked}
          </p>
          <p className="mt-1 text-sm text-muted">frases já agendadas</p>
        </div>
        <div className="panel p-5">
          <p className="label">amanhã</p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
            {upcoming[0]?.count ?? 0}
          </p>
          <p className="mt-1 text-sm text-muted">voltam de novo</p>
        </div>
      </div>

      <div className="panel p-5">
        <p className="label">por degrau</p>
        <ul className="mt-3 space-y-2">
          {steps.map((step, index) => (
            <li
              key={step.days}
              className="flex items-center justify-between gap-4 border-t border-line pt-2 first:border-t-0 first:pt-0"
            >
              <span className="text-sm">
                <span className="font-mono text-[0.75rem] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                volta em {step.days} {step.days === 1 ? "dia" : "dias"}
              </span>
              <span className="font-mono text-[0.75rem] text-ink">
                {step.count} {step.count === 1 ? "frase" : "frases"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

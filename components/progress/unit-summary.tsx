"use client";

import { useEffect, useState } from "react";
import { lessonKey, loadProgress, streakDays, type Progress } from "@/lib/progress";

export function UnitSummary({
  level,
  unit,
  lessons,
}: {
  level: string;
  unit: string;
  lessons: string[];
}) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  if (!progress) {
    return <p className="label">progresso salvo neste aparelho</p>;
  }

  const done = lessons.filter(
    (slug) => progress.lessons[lessonKey(level, unit, slug)],
  ).length;
  const streak = streakDays(progress.days);

  return (
    <div>
      <p className="label">neste aparelho</p>
      <p className="mt-2.5 text-[0.95rem] leading-relaxed">
        {done} de {lessons.length} lições feitas
      </p>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        {streak > 0
          ? `sequência de ${streak} ${streak === 1 ? "dia" : "dias"}`
          : "a primeira lição fecha o dia 1"}
      </p>
      <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">
        Feche a lição inteira para ela contar aqui. Um dia corrido não zera a
        sequência.
      </p>
    </div>
  );
}

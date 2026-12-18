"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { survivalKey } from "@/lib/badges";
import { loadProgress, type Progress } from "@/lib/progress";

export type ScenarioMeta = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  goal: string;
  minutes: number;
  activities: number;
  place: string;
  canDo: string;
};

export function SurvivalList({ scenarios }: { scenarios: ScenarioMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const doneCount = progress
    ? scenarios.filter((scenario) => progress.lessons[survivalKey(scenario.slug)])
        .length
    : 0;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="label">os quatro cenários</p>
        <p className="font-mono text-[0.7rem] text-muted">
          {progress
            ? `${doneCount} de ${scenarios.length} feitos neste aparelho`
            : "progresso salvo neste aparelho"}
        </p>
      </div>

      <ol className="mt-4 grid gap-4 sm:grid-cols-2">
        {scenarios.map((scenario) => {
          const done = Boolean(
            progress?.lessons[survivalKey(scenario.slug)],
          );

          return (
            <li key={scenario.slug}>
              <Link
                href={`/sobrevivencia/${scenario.slug}`}
                className={`flex h-full flex-col justify-between gap-4 rounded-3xl border-2 p-6 transition hover:border-ink ${
                  done ? "border-leaf bg-leaf-soft" : "border-line bg-surface"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      cenário {String(scenario.number).padStart(2, "0")} ·{" "}
                      {scenario.place}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide ${
                        done
                          ? "bg-leaf text-white"
                          : "bg-line/60 text-muted"
                      }`}
                    >
                      {done ? "feito" : "começar"}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {scenario.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {scenario.subtitle}
                  </p>

                  <p className="mt-4 border-l-4 border-marker pl-3 text-[0.9rem] leading-relaxed">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      eu consigo…{" "}
                    </span>
                    {scenario.canDo}
                  </p>
                </div>

                <p className="font-mono text-[0.7rem] text-muted">
                  {scenario.activities} atividades · {scenario.minutes} min
                </p>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

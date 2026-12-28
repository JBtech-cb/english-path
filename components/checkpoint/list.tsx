"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { adaptivePassed } from "@/lib/badges";
import { loadProgress, type Progress } from "@/lib/progress";

export type CheckpointUnitMeta = {
  level: string;
  slug: string;
  number: number;
  title: string;
  goal: string;
  badgeText: string;
  lessons: number;
  keys: string[];
  adaptiveKey: string;
};

export function CheckpointList({ units }: { units: CheckpointUnitMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  return (
    <ol className="mt-4 grid gap-4 sm:grid-cols-2">
      {units.map((unit) => {
        const record = progress?.lessons[unit.adaptiveKey];
        const passed = progress
          ? adaptivePassed(progress, unit.level, unit.slug)
          : false;
        const lessonsDone = progress
          ? unit.keys.filter((key) => progress.lessons[key]).length
          : 0;
        const earned = passed || (progress ? lessonsDone === unit.keys.length : false);

        return (
          <li key={`${unit.level}/${unit.slug}`}>
            <div
              className={`flex h-full flex-col justify-between gap-4 rounded-3xl border-2 p-6 ${
                earned ? "border-leaf bg-leaf-soft" : "border-line bg-surface"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    {unit.level} · unidade {String(unit.number).padStart(2, "0")} ·{" "}
                    {unit.title}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide ${
                      earned
                        ? "bg-leaf text-white"
                        : "bg-line/60 text-muted"
                    }`}
                  >
                    {earned ? "selo conquistado" : "selo em aberto"}
                  </span>
                </div>

                <p className="mt-3 text-[0.95rem] leading-relaxed">
                  <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    eu consigo…{" "}
                  </span>
                  {unit.badgeText}
                </p>

                <p className="mt-3 font-mono text-[0.7rem] leading-relaxed text-muted">
                  {lessonsDone} de {unit.lessons} lições feitas
                  {record
                    ? ` · checkpoint adaptativo: ${record.best}/${record.total}`
                    : " · checkpoint adaptativo ainda não feito"}
                </p>
              </div>

              <Link
                href={`/checkpoint/${unit.level.toLowerCase()}/${unit.slug}`}
                className="btn-solid w-full px-4 py-2.5 text-[0.85rem]"
              >
                {record ? "Refazer o checkpoint" : "Fazer o checkpoint adaptativo"}
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

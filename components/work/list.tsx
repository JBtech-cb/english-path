"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Progress } from "@/lib/progress";
import { workKey, workWritingKey } from "@/lib/work";

export type WorkMissionMeta = {
  slug: string;
  number: number;
  title: string;
  subtitle: string;
  minutes: number;
  activities: number;
  place: string;
  canDo: string;
  checklist: number;
};

export function WorkList({ missions }: { missions: WorkMissionMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const doneCount = progress
    ? missions.filter(
        (mission) =>
          progress.lessons[workKey(mission.slug)] &&
          progress.lessons[workWritingKey(mission.slug)],
      ).length
    : 0;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="label">as três missões</p>
        <p className="font-mono text-[0.7rem] text-muted">
          {progress
            ? `${doneCount} de ${missions.length} missões concluídas neste aparelho`
            : "progresso salvo neste aparelho"}
        </p>
      </div>

      <ol className="mt-4 grid gap-4 lg:grid-cols-3">
        {missions.map((mission) => {
          const activitiesDone = Boolean(progress?.lessons[workKey(mission.slug)]);
          const writingRecord = progress?.writings?.[workWritingKey(mission.slug)];
          const writingDone = Boolean(
            writingRecord || progress?.lessons[workWritingKey(mission.slug)],
          );
          const complete = activitiesDone && writingDone;
          const started = activitiesDone || writingDone;

          return (
            <li key={mission.slug}>
              <article
                className={`flex h-full flex-col justify-between gap-5 rounded-3xl border-2 p-6 ${
                  complete ? "border-leaf bg-leaf-soft" : "border-line bg-surface"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      missão {String(mission.number).padStart(2, "0")} ·{" "}
                      {mission.place}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wide ${
                        complete
                          ? "bg-leaf text-white"
                          : started
                            ? "bg-marker text-ink"
                            : "bg-line/60 text-muted"
                      }`}
                    >
                      {complete ? "concluída" : started ? "em andamento" : "começar"}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                    {mission.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {mission.subtitle}
                  </p>

                  <p className="mt-4 border-l-4 border-marker pl-3 text-[0.9rem] leading-relaxed">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      eu consigo…{" "}
                    </span>
                    {mission.canDo}
                  </p>

                  <dl className="mt-5 space-y-1.5 font-mono text-[0.7rem] text-muted">
                    <div className="flex items-center justify-between gap-3">
                      <dt>atividades</dt>
                      <dd className={activitiesDone ? "text-leaf-dark" : ""}>
                        {activitiesDone ? "feitas" : `pendentes · ${mission.activities}`}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt>escrita guiada</dt>
                      <dd className={writingDone ? "text-leaf-dark" : ""}>
                        {writingRecord
                          ? `${writingRecord.met.length} de ${writingRecord.total} itens`
                          : writingDone
                            ? "feita"
                            : `pendente · checklist de ${mission.checklist}`}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt>tempo</dt>
                      <dd>{mission.minutes} min + escrita</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link
                    href={`/trabalho/${mission.slug}`}
                    className="btn-solid flex-1 px-4 py-2.5 text-[0.85rem]"
                  >
                    {activitiesDone ? "Refazer atividades" : "Fazer atividades"}
                  </Link>
                  <Link
                    href={`/trabalho/${mission.slug}/escrita`}
                    className="btn-outline flex-1 px-4 py-2.5 text-[0.85rem]"
                  >
                    {writingDone ? "Rever escrita" : "Abrir escrita"}
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

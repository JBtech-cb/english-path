"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadProgress, type Progress } from "@/lib/progress";
import { workKey, workWritingKey } from "@/lib/work";

export type WorkMissionMeta = {
  slug: string;
  number: number;
  part: 1 | 2;
  title: string;
  subtitle: string;
  minutes: number;
  activities: number;
  place: string;
  canDo: string;
  hasWriting: boolean;
  checklist: number;
  meetingAudio: number;
  speaking: number;
};

const groupTitles: Record<number, { label: string; title: string }> = {
  1: {
    label: "Trabalho 1",
    title: "Se apresentar, conversa curta e e-mail",
  },
  2: {
    label: "Trabalho 2",
    title: "Stand-up e reunião",
  },
};

export function WorkList({ missions }: { missions: WorkMissionMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  function complete(mission: WorkMissionMeta) {
    if (!progress?.lessons[workKey(mission.slug)]) return false;
    if (!mission.hasWriting) return true;
    return Boolean(
      progress.writings?.[workWritingKey(mission.slug)] ||
        progress.lessons[workWritingKey(mission.slug)],
    );
  }

  const doneCount = progress
    ? missions.filter((mission) => complete(mission)).length
    : 0;

  const parts = Array.from(new Set(missions.map((mission) => mission.part))).sort(
    (a, b) => a - b,
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="label">as missões de trabalho</p>
        <p className="font-mono text-[0.7rem] text-muted">
          {progress
            ? `${doneCount} de ${missions.length} missões concluídas neste aparelho`
            : "progresso salvo neste aparelho"}
        </p>
      </div>

      <div className="mt-6 space-y-10">
        {parts.map((part) => {
          const group = groupTitles[part] ?? {
            label: `Trabalho ${part}`,
            title: "",
          };
          const items = missions.filter((mission) => mission.part === part);

          return (
            <section
              key={part}
              aria-label={`${group.label} · ${group.title}`}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  {group.label}
                </h2>
                <p className="font-mono text-[0.7rem] uppercase tracking-wide text-muted">
                  {group.title}
                </p>
              </div>

              <ol
                className={`mt-4 grid gap-4 ${
                  items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
                }`}
              >
                {items.map((mission) => {
                  const activitiesDone = Boolean(
                    progress?.lessons[workKey(mission.slug)],
                  );
                  const writingRecord = mission.hasWriting
                    ? progress?.writings?.[workWritingKey(mission.slug)]
                    : undefined;
                  const writingDone =
                    mission.hasWriting &&
                    Boolean(
                      writingRecord ||
                        progress?.lessons[workWritingKey(mission.slug)],
                    );
                  const isComplete = activitiesDone && (!mission.hasWriting || writingDone);
                  const started = activitiesDone || writingDone;

                  return (
                    <li key={mission.slug}>
                      <article
                        className={`flex h-full flex-col justify-between gap-5 rounded-3xl border-2 p-6 ${
                          isComplete
                            ? "border-leaf bg-leaf-soft"
                            : "border-line bg-surface"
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
                                isComplete
                                  ? "bg-leaf text-white"
                                  : started
                                    ? "bg-marker text-ink"
                                    : "bg-line/60 text-muted"
                              }`}
                            >
                              {isComplete
                                ? "concluída"
                                : started
                                  ? "em andamento"
                                  : "começar"}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                            {mission.title}
                          </h3>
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
                                {activitiesDone
                                  ? "feitas"
                                  : `pendentes · ${mission.activities}`}
                              </dd>
                            </div>

                            {mission.hasWriting ? (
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
                            ) : (
                              <div className="flex items-center justify-between gap-3">
                                <dt>escuta + fala</dt>
                                <dd className={activitiesDone ? "text-leaf-dark" : ""}>
                                  {activitiesDone
                                    ? "praticadas"
                                    : `${mission.meetingAudio} áudios de reunião · ${mission.speaking} falas no microfone`}
                                </dd>
                              </div>
                            )}

                            <div className="flex items-center justify-between gap-3">
                              <dt>tempo</dt>
                              <dd>
                                {mission.minutes} min
                                {mission.hasWriting ? " + escrita" : ""}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                          <Link
                            href={`/trabalho/${mission.slug}`}
                            className={`btn-solid px-4 py-2.5 text-[0.85rem] ${
                              mission.hasWriting ? "flex-1" : "w-full"
                            }`}
                          >
                            {activitiesDone
                              ? mission.hasWriting
                                ? "Refazer atividades"
                                : "Refazer missão"
                              : mission.hasWriting
                                ? "Fazer atividades"
                                : "Fazer missão"}
                          </Link>
                          {mission.hasWriting ? (
                            <Link
                              href={`/trabalho/${mission.slug}/escrita`}
                              className="btn-outline flex-1 px-4 py-2.5 text-[0.85rem]"
                            >
                              {writingDone ? "Rever escrita" : "Abrir escrita"}
                            </Link>
                          ) : null}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}

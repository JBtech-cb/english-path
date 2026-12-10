"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LessonPlayer } from "@/components/lesson/player";
import type { Lesson } from "@/lib/curriculum/types";
import { loadProgress } from "@/lib/progress";
import { gradeReview, reviewQueue, type ResolvedReview } from "@/lib/review";

type State =
  | { status: "loading" }
  | { status: "empty" }
  | {
      status: "ready";
      lesson: Lesson;
      keyById: Record<string, string>;
      sources: string[];
    };

function buildLesson(queue: ResolvedReview[]): Extract<State, { status: "ready" }> {
  const keyById: Record<string, string> = {};
  const sources: string[] = [];

  for (const item of queue) {
    keyById[item.activity.id] = item.key;
    const label = `${item.unit.title.split(" ")[0]} · ${item.lesson.title}`;
    if (!sources.includes(label)) sources.push(label);
  }

  return {
    status: "ready",
    keyById,
    sources: sources.slice(0, 4),
    lesson: {
      slug: "revisao-de-hoje",
      number: 1,
      title: "Revisão de hoje",
      subtitle: `${queue.length} ${queue.length === 1 ? "frase" : "frases"} que estavam para voltar`,
      goal:
        "Buscar de memória o que você já estudou, sem reler. O que sair certo agora volta mais tarde; o que falhar volta amanhã.",
      minutes: 4,
      skills: ["gramatica", "vocabulario", "escuta", "fala"],
      newWords: [],
      activities: queue.map((item) => item.activity),
      task: {
        title: "Feche com uma frase sua",
        body:
          "Escolha a frase desta revisão que você quase errou e diga em voz alta três vezes, mudando uma palavra (o lugar, a pessoa, o número). O objetivo não é repetir de cor: é usar o mesmo molde numa frase que ainda não existe.",
      },
    },
  };
}

export function ReviewSession() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const queue = reviewQueue(loadProgress());
    setState(queue.length === 0 ? { status: "empty" } : buildLesson(queue));
  }, []);

  if (state.status === "loading") {
    return (
      <div className="panel p-6">
        <p className="label">montando a fila de hoje</p>
      </div>
    );
  }

  if (state.status === "empty") {
    return (
      <div className="panel p-6 sm:p-8">
        <p className="label">nada para revisar agora</p>
        <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight">
          A fila de hoje está vazia.
        </h2>
        <p className="mt-3 max-w-[36rem] text-[0.95rem] leading-relaxed text-muted">
          Cada atividade de uma lição fechada entra aqui e volta no dia 1, 3, 7,
          16 e 35. Errou? Volta amanhã, na frente das outras. Feche uma lição nova
          e a revisão aparece amanhã.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link href="/trilha" className="btn-solid">
            Ir para a trilha
          </Link>
          <Link href="/curriculo/a1/unidade-4" className="btn-outline">
            Ver a unidade 4
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.65rem] uppercase tracking-wide text-muted">
        <span>{state.lesson.activities.length} itens na fila</span>
        <span className="text-line">/</span>
        <span>de {state.sources.join(" · ")}</span>
      </div>

      <div className="h-[calc(100dvh-4rem)] overflow-hidden rounded-3xl border-2 border-line">
        <LessonPlayer
          lesson={state.lesson}
          level="A1"
          unitSlug="revisao"
          unitHref="/revisao"
          trailHref="/trilha"
          reviewMode
          onGraded={(activityId, correct) => {
            const key = state.keyById[activityId];
            if (key) gradeReview(key, correct);
          }}
        />
      </div>
    </div>
  );
}

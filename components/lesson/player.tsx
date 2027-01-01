"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { skillLabels, type Lesson } from "@/lib/curriculum/types";
import { lessonKey, recordLesson } from "@/lib/progress";
import { recordLessonReviews } from "@/lib/review";
import {
  ActivityView,
  activityKindLabel,
  answerText,
  draftCorrect,
  draftReady,
  emptyDraft,
  spokenSentence,
  type Draft,
} from "./activities";
import { SpeakButton } from "./speak-button";
import { LessonNotebook, LessonWords } from "./notebook";
import { PronunciationCoach } from "./pronunciation";
import { WritingStudio } from "@/components/work/writing-studio";
import type { WritingTask } from "@/lib/writing";

type LessonPlayerProps = {
  lesson: Lesson;
  level: string;
  unitSlug: string;
  unitHref: string;
  trailHref: string;
  nextHref?: string;
  nextTitle?: string;
  /** Sessão de revisão: não fecha lição, e cada resposta reagenda o item. */
  reviewMode?: boolean;
  /** Nome do modo na tela, quando não é lição nem checkpoint (ex.: cenário). */
  modeLabel?: string;
  /** Texto do selo no fim, quando “concluído” não combina (ex.: missão concluída). */
  doneLabel?: string;
  /** Escrita guiada no fim da missão de trabalho. */
  writing?: WritingTask;
  writingKey?: string;
  /** Rótulo do botão de voltar quando não há próxima lição. */
  backLabel?: string;
  onGraded?: (activityId: string, correct: boolean) => void;
};

type Screen = "intro" | "practice" | "write" | "done";
type Result = { correct: boolean } | null;

export function LessonPlayer({
  lesson,
  level,
  unitSlug,
  unitHref,
  trailHref,
  nextHref,
  nextTitle,
  reviewMode = false,
  modeLabel,
  doneLabel,
  writing,
  writingKey,
  backLabel,
  onGraded,
}: LessonPlayerProps) {
  const key = lessonKey(level, unitSlug, lesson.slug);
  const total = lesson.activities.length;

  const [screen, setScreen] = useState<Screen>("intro");
  const [cursor, setCursor] = useState(0);
  const [draft, setDraft] = useState<Draft>(() =>
    emptyDraft(lesson.activities[0]),
  );
  const [result, setResult] = useState<Result>(null);
  const [attempt, setAttempt] = useState(0);
  const [firstPass, setFirstPass] = useState<Record<string, boolean>>({});
  const [mistakes, setMistakes] = useState<string[]>([]);
  const [sheet, setSheet] = useState<null | "error" | "notebook">(null);
  const [writingResult, setWritingResult] = useState<{
    met: number;
    total: number;
  } | null>(null);

  const activity = lesson.activities[cursor];
  const score = Object.values(firstPass).filter(Boolean).length;
  const ready = activity ? draftReady(draft) : false;

  function start() {
    setScreen("practice");
    setWritingResult(null);
    setCursor(0);
    setDraft(emptyDraft(lesson.activities[0]));
    setResult(null);
    setAttempt((value) => value + 1);
  }

  function check() {
    if (!activity || result || !draftReady(draft)) return;

    const correct = draftCorrect(activity, draft);
    onGraded?.(activity.id, correct);

    setFirstPass((previous) =>
      activity.id in previous
        ? previous
        : { ...previous, [activity.id]: correct },
    );
    if (!correct) {
      setMistakes((previous) =>
        previous.includes(activity.id) ? previous : [...previous, activity.id],
      );
    }
    setResult({ correct });
  }

  function advance() {
    if (!result?.correct) return;

    if (cursor + 1 < lesson.activities.length) {
      const next = cursor + 1;
      setCursor(next);
      setDraft(emptyDraft(lesson.activities[next]));
      setResult(null);
      setAttempt((value) => value + 1);
      return;
    }

    if (writing && writingKey) {
      setScreen("write");
      return;
    }

    setScreen("done");
  }

  function retry() {
    if (!activity) return;
    // Na narrativa e no convite, o texto fica na tela: a pessoa corrige só o que errou.
    if (activity.kind !== "narrative" && activity.kind !== "invite") {
      setDraft(emptyDraft(activity));
      setAttempt((value) => value + 1);
    }
    setResult(null);
    setSheet(null);
  }

  function restart() {
    setFirstPass({});
    setMistakes([]);
    setSheet(null);
    start();
  }

  useEffect(() => {
    if (screen !== "done" || reviewMode) return;
    recordLesson(key, score, total);
    recordLessonReviews(level, unitSlug, lesson, firstPass);
    // A lição fecha uma vez só; refazer não reescreve a fila do dia.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, reviewMode]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && sheet) {
        setSheet(null);
        return;
      }

      if (event.key !== "Enter") return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      // A escrita tem os próprios botões e atalhos.
      if (screen === "write") return;

      event.preventDefault();

      if (sheet) {
        if (sheet === "error") retry();
        else setSheet(null);
        return;
      }

      if (screen === "intro") {
        start();
        return;
      }

      if (screen === "practice" && result) {
        if (result.correct) advance();
        else retry();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const missed = lesson.activities.filter((item) =>
    mistakes.includes(item.id),
  );

  if (screen === "write" && writing && writingKey) {
    return (
      <WritingStudio
        task={writing}
        storageKey={writingKey}
        exitHref={unitHref}
        modeLabel={modeLabel}
        onFinish={(summary) => {
          setWritingResult(summary);
          setScreen("done");
        }}
      />
    );
  }

  return (
    <div className="relative flex h-full flex-col bg-paper">
      <div className="border-b-2 border-line bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href={unitHref}
            aria-label="sair da lição"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-line/60 text-lg leading-none text-muted transition hover:bg-line hover:text-ink"
          >
            ×
          </Link>

          <div className="flex flex-1 gap-1.5" aria-hidden>
            {screen === "intro" ? (
              <span className="h-2 w-full rounded-full bg-line" />
            ) : (
              Array.from({ length: total }).map((_, index) => (
                <span
                  key={index}
                  className={`h-2 flex-1 rounded-full ${
                    screen === "done" || index < cursor
                      ? "bg-leaf"
                      : index === cursor
                        ? "bg-sun"
                        : "bg-line"
                  }`}
                />
              ))
            )}
          </div>

          <span className="shrink-0 font-mono text-[0.7rem] text-muted">
            {screen === "intro"
              ? `${total} atividades`
              : screen === "done"
                ? "fim"
                : `${cursor + 1}/${total}`}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
          {screen === "intro" ? (
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                {modeLabel ??
                  (reviewMode
                    ? "revisão espaçada"
                    : lesson.kind === "checkpoint"
                      ? "checkpoint"
                      : `lição ${String(lesson.number).padStart(2, "0")}`)}{" "}
                · {lesson.minutes} min
              </p>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                {lesson.title}
              </h1>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
                {lesson.subtitle}
              </p>

              <div className="mt-6 rounded-2xl border-2 border-leaf bg-leaf-soft p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-leaf-dark">
                  ao terminar, você consegue
                </p>
                <p className="mt-2 text-[1rem] font-medium leading-relaxed text-ink">
                  {lesson.goal}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {lesson.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-surface px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wide text-muted ring-1 ring-line"
                  >
                    {skillLabels[skill]}
                  </span>
                ))}
              </div>

              {writing ? (
                <div className="mt-6 rounded-2xl border-2 border-line bg-surface p-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    no fim, escrita guiada
                  </p>
                  <p className="mt-1.5 text-[0.95rem] font-medium leading-snug">
                    {writing.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Você escreve um texto curto com banco de frases e um
                    checklist que o app confere no seu texto — sem resposta
                    única.
                  </p>
                </div>
              ) : null}

              <p className="mt-6 text-sm leading-relaxed text-muted">
                São {total} atividades curtas. Se errar, aparece a explicação do
                erro e você escolhe entre tentar de novo ou reler a explicação
                inteira — nada é perdido.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                As frases em inglês tocam no alto-falante ao lado delas, e há
                atividades de ouvir e de falar. No fim da lição você treina a
                pronúncia no microfone.
              </p>
            </div>
          ) : null}

          {screen === "practice" && activity ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                    {activityKindLabel[activity.kind]}
                  </p>
                  {activity.kind !== "dictation" &&
                  activity.kind !== "speak" &&
                  activity.kind !== "meeting" &&
                  activity.kind !== "narrative" &&
                  activity.kind !== "invite" ? (
                    <SpeakButton
                      text={spokenSentence(activity)}
                      label="ouvir a frase em inglês"
                      showLabel
                    />
                  ) : null}
                </div>
                {activity.hint && !result ? (
                  <HintButton hint={activity.hint} />
                ) : null}
              </div>

              <div className="mt-4 rounded-2xl border-2 border-line bg-surface p-5 sm:p-6">
                <ActivityView
                  key={`${activity.id}-${attempt}`}
                  activity={activity}
                  draft={draft}
                  locked={result !== null}
                  onDraft={setDraft}
                />
              </div>
            </div>
          ) : null}

          {screen === "done" ? (
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                {doneLabel ??
                  (modeLabel
                    ? `${modeLabel} concluído`
                    : reviewMode
                      ? "revisão concluída"
                      : lesson.kind === "checkpoint"
                        ? "checkpoint concluído"
                        : "lição concluída")}
              </p>

              <p className="mt-2 font-display text-5xl font-semibold tracking-tight">
                {score}
                <span className="text-muted"> de {total}</span>
              </p>
              <p className="mt-1 text-sm text-muted">certas de primeira</p>

              <p className="mt-4 max-w-[38rem] text-[0.95rem] leading-relaxed text-muted">
                {reviewMode
                  ? score === total
                    ? "Tudo lembrado. Esses itens voltam mais tarde, com um intervalo maior."
                    : "O que falhou volta amanhã, na frente da fila. O que saiu certo ganhou mais tempo."
                  : score === total
                    ? "Tudo de primeira. A próxima lição conta com isto fechado."
                    : "As que você errou ficam salvas e voltam amanhã na revisão espaçada."}
              </p>

              {missed.length > 0 ? (
                <div className="mt-6 rounded-2xl border-2 border-pen/30 bg-pen/5 p-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-pen">
                    voltam na revisão
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {missed.map((item) => (
                      <li
                        key={item.id}
                        className="text-[0.9rem] leading-relaxed text-muted"
                      >
                        {item.prompt}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {writing && writingResult ? (
                <div className="mt-6 rounded-2xl border-2 border-leaf bg-leaf-soft p-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-leaf-dark">
                    escrita guiada
                  </p>
                  <p className="mt-1 text-[0.95rem] font-medium leading-relaxed text-ink">
                    {writingResult.met} de {writingResult.total} itens do
                    checklist no seu texto. A escrita ficou salva neste
                    aparelho.
                  </p>
                </div>
              ) : null}

              <div className="mt-6 rounded-2xl border-2 border-line bg-surface p-5">
                <LessonWords lesson={lesson} />
              </div>

              <div className="mt-6 rounded-2xl border-2 border-line bg-surface p-5">
                <PronunciationCoach lesson={lesson} />
              </div>

              <div className="mt-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                  produza antes de fechar
                </p>
                <h2 className="mt-2 font-display text-lg font-semibold tracking-tight">
                  {lesson.task.title}
                </h2>
                <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                  {lesson.task.body}
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t-2 border-line bg-surface">
        <div className="mx-auto w-full max-w-3xl px-4 py-3.5 sm:px-6">
          {screen === "intro" ? (
            <div className="flex flex-col gap-3 sm:flex-row-reverse">
              <button type="button" onClick={start} className="btn-solid sm:flex-1">
                Começar as atividades
              </button>
              <button
                type="button"
                onClick={() => setSheet("notebook")}
                className="btn-outline"
              >
                Ler a explicação
              </button>
            </div>
          ) : null}

          {screen === "practice" ? (
            result ? (
              result.correct ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                      ✓
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-leaf-dark">Isso mesmo.</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">
                        {activity?.explanation}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={advance}
                    className="btn-solid w-full sm:w-auto"
                  >
                    {cursor + 1 < total
                      ? "Continuar"
                      : writing
                        ? "Ir para a escrita"
                        : "Ver o resultado"}
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pen text-white">
                      !
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-pen">Ainda não.</p>
                      <p className="mt-0.5 text-sm leading-relaxed">
                        {activity?.explanation}
                      </p>
                      {activity &&
                      activity.kind !== "narrative" &&
                      activity.kind !== "invite" ? (
                        <p className="mt-1.5 font-mono text-[0.8rem] break-words">
                          resposta: {answerText(activity)}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={retry}
                      className="btn-solid sm:flex-1"
                    >
                      {activity?.kind === "narrative"
                        ? "Corrigir as frases"
                        : activity?.kind === "invite"
                          ? "Corrigir a mensagem"
                          : "Tentar de novo"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSheet("error")}
                      className="btn-outline sm:flex-1"
                    >
                      Revisar a explicação
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="flex items-center justify-between gap-3">
                <p className="hidden text-sm text-muted sm:block">
                  Responda e confira. A explicação só aparece depois.
                </p>
                <button
                  type="button"
                  onClick={check}
                  disabled={!ready}
                  className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  Conferir
                </button>
              </div>
            )
          ) : null}

          {screen === "done" ? (
            <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
              {reviewMode ? (
                <Link href="/trilha" className="btn-solid sm:flex-1">
                  Voltar para a trilha
                </Link>
              ) : nextHref ? (
                <Link href={nextHref} className="btn-solid sm:flex-1">
                  Próxima: {nextTitle}
                </Link>
              ) : (
                <Link href={unitHref} className="btn-solid sm:flex-1">
                  {backLabel ?? "Voltar para a unidade"}
                </Link>
              )}

              {reviewMode ? (
                <Link href="/revisao" className="btn-outline">
                  Ver a fila
                </Link>
              ) : (
                <>
                  <Link href={trailHref} className="btn-outline">
                    Ver a trilha
                  </Link>
                  <button type="button" onClick={restart} className="btn-outline">
                    Recomeçar
                  </button>
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>

      {sheet ? (
        <div className="absolute inset-0 z-20 flex flex-col bg-paper">
          <div className="border-b-2 border-line bg-surface">
            <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <p className="font-display text-lg font-semibold tracking-tight">
                {sheet === "error" ? "Por que não era essa" : "A explicação"}
              </p>
              <button
                type="button"
                onClick={() => setSheet(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-line/60 text-lg leading-none text-muted transition hover:bg-line hover:text-ink"
                aria-label="fechar a explicação"
              >
                ×
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-3xl space-y-8 px-4 py-6 sm:px-6">
              {sheet === "error" && activity ? (
                <div className="rounded-2xl border-2 border-pen/30 bg-pen/5 p-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-pen">
                    a atividade
                  </p>
                  <p className="mt-2 text-[0.95rem] font-medium leading-relaxed">
                    {activity.prompt}
                  </p>
                  <p className="mt-1.5 whitespace-pre-line font-mono text-[0.8rem]">
                    {activity.kind !== "narrative" &&
                    activity.kind !== "invite"
                      ? `resposta: ${answerText(activity)}`
                      : activity.kind === "invite"
                        ? answerText(activity)
                        : null}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {activity.explanation}
                  </p>
                </div>
              ) : null}

              <LessonNotebook lesson={lesson} />
              <LessonWords lesson={lesson} />
            </div>
          </div>

          <div className="border-t-2 border-line bg-surface">
            <div className="mx-auto flex w-full max-w-3xl gap-2.5 px-4 py-3.5 sm:px-6">
              {sheet === "error" ? (
                <>
                  <button
                    type="button"
                    onClick={retry}
                    className="btn-solid flex-1"
                  >
                    {activity?.kind === "narrative"
                      ? "Corrigir as frases"
                      : activity?.kind === "invite"
                        ? "Corrigir a mensagem"
                        : "Tentar de novo"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSheet(null)}
                    className="btn-outline"
                  >
                    Voltar
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setSheet(null)}
                  className="btn-solid flex-1"
                >
                  Voltar
                </button>
              )}
            </div>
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
        className="rounded-full bg-marker px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wide text-ink transition hover:bg-marker-soft"
      >
        {open ? "fechar a dica" : "dica"}
      </button>
      {open ? (
        <p className="mt-2 border-l-4 border-marker pl-3 text-[0.85rem] leading-relaxed text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

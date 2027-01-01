"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ActivityView,
  activityKindLabel,
  answerText,
  draftCorrect,
  draftReady,
  emptyDraft,
  spokenSentence,
  type Draft,
} from "@/components/lesson/activities";
import { SpeakButton } from "@/components/lesson/speak-button";
import {
  ADAPTIVE_MAX_ITEMS,
  ADAPTIVE_MAX_REINFORCEMENTS,
  ADAPTIVE_PASS_RATIO,
  pickReinforcement,
  type AdaptiveItem,
  type AdaptivePlan,
} from "@/lib/adaptive";
import { adaptiveKey } from "@/lib/badges";
import { recordLesson } from "@/lib/progress";

type Screen = "intro" | "practice" | "done";

export function AdaptiveCheckpoint({
  plan,
  badgeText,
  unitHref,
}: {
  plan: AdaptivePlan;
  badgeText: string;
  unitHref: string;
}) {
  const [screen, setScreen] = useState<Screen>("intro");
  const [queue, setQueue] = useState<AdaptiveItem[]>(() => plan.base);
  const [cursor, setCursor] = useState(0);
  const [draft, setDraft] = useState<Draft>(() =>
    emptyDraft(plan.base[0].activity),
  );
  const [result, setResult] = useState<{ correct: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [baseResults, setBaseResults] = useState<Record<string, boolean>>({});
  const [usedIds, setUsedIds] = useState<Set<string>>(
    () => new Set(plan.base.map((item) => item.activity.id)),
  );
  const [reinforcements, setReinforcements] = useState<Record<string, number>>(
    {},
  );
  const [added, setAdded] = useState(0);
  const [saved, setSaved] = useState(false);

  const item = queue[cursor];
  const activity = item?.activity;
  const ready = activity ? draftReady(draft) : false;
  const baseTotal = plan.base.length;
  const baseCorrect = Object.values(baseResults).filter(Boolean).length;
  const passed = baseTotal > 0 && baseCorrect / baseTotal >= ADAPTIVE_PASS_RATIO;

  const lessonRows = Array.from(
    new Set(plan.base.map((entry) => entry.lessonSlug)),
  ).map((slug) => {
    const items = plan.base.filter((entry) => entry.lessonSlug === slug);
    return {
      slug,
      title: items[0].lessonTitle,
      right: items.filter((entry) => baseResults[entry.activity.id]).length,
      total: items.length,
    };
  });

  function start() {
    setQueue(plan.base);
    setCursor(0);
    setDraft(emptyDraft(plan.base[0].activity));
    setResult(null);
    setBaseResults({});
    setUsedIds(new Set(plan.base.map((entry) => entry.activity.id)));
    setReinforcements({});
    setAdded(0);
    setSaved(false);
    setAttempt((value) => value + 1);
    setScreen("practice");
  }

  function check() {
    if (!item || !activity || result || !draftReady(draft)) return;

    const correct = draftCorrect(activity, draft);

    if (item.role === "base") {
      // Conta só a primeira tentativa: tentar de novo não apaga o erro.
      setBaseResults((previous) =>
        activity.id in previous ? previous : { ...previous, [activity.id]: correct },
      );
    }

    if (!correct) {
      const count = reinforcements[item.lessonSlug] ?? 0;
      if (
        count < ADAPTIVE_MAX_REINFORCEMENTS &&
        queue.length < ADAPTIVE_MAX_ITEMS
      ) {
        const next = pickReinforcement(
          plan,
          item.lessonSlug,
          usedIds,
          activity.kind,
        );
        if (next) {
          const nextQueue = [...queue];
          nextQueue.splice(cursor + 1, 0, next);
          setQueue(nextQueue);
          setUsedIds((previous) => new Set(previous).add(next.activity.id));
          setReinforcements((previous) => ({
            ...previous,
            [item.lessonSlug]: count + 1,
          }));
          setAdded((value) => value + 1);
        }
      }
    }

    setResult({ correct });
  }

  function advance() {
    if (!result?.correct) return;

    if (cursor + 1 < queue.length) {
      const next = cursor + 1;
      setCursor(next);
      setDraft(emptyDraft(queue[next].activity));
      setResult(null);
      setAttempt((value) => value + 1);
      return;
    }

    setScreen("done");
  }

  function retry() {
    if (!activity) return;
    // Na narrativa e no convite, o texto fica na tela para a pessoa corrigir.
    if (activity.kind !== "narrative" && activity.kind !== "invite") {
      setDraft(emptyDraft(activity));
      setAttempt((value) => value + 1);
    }
    setResult(null);
  }

  useEffect(() => {
    if (screen !== "done" || saved) return;
    recordLesson(adaptiveKey(plan.level, plan.unitSlug), baseCorrect, baseTotal);
    setSaved(true);
  }, [screen, saved, baseCorrect, baseTotal, plan.level, plan.unitSlug]);

  return (
    <div className="relative flex h-full flex-col bg-paper">
      <div className="border-b-2 border-line bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href={unitHref}
            aria-label="sair do checkpoint"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-line/60 text-lg leading-none text-muted transition hover:bg-line hover:text-ink"
          >
            ×
          </Link>

          <div className="flex flex-1 gap-1.5" aria-hidden>
            {screen === "intro" ? (
              <span className="h-2 w-full rounded-full bg-line" />
            ) : (
              Array.from({ length: queue.length }).map((_, index) => (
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
              ? `${baseTotal} + reforços`
              : screen === "done"
                ? "fim"
                : `${cursor + 1}/${queue.length}`}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
          {screen === "intro" ? (
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                checkpoint adaptativo · {plan.unitTitle}
              </p>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                O checkpoint que muda com você.
              </h1>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
                São {baseTotal} perguntas de base, duas de cada lição. Cada erro
                traz até {ADAPTIVE_MAX_REINFORCEMENTS} atividades de reforço da
                mesma lição, na hora — e a sessão não passa de{" "}
                {ADAPTIVE_MAX_ITEMS} itens.
              </p>

              <div className="mt-6 rounded-2xl border-2 border-leaf bg-leaf-soft p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-leaf-dark">
                  ao terminar, você consegue
                </p>
                <p className="mt-2 text-[1rem] font-medium leading-relaxed text-ink">
                  Eu consigo {badgeText}
                </p>
              </div>

              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                <li>
                  Acertou de primeira: segue para a próxima. Errou: a explicação
                  aparece e um reforço da mesma lição entra logo depois.
                </li>
                <li>
                  Acertar {Math.round(ADAPTIVE_PASS_RATIO * 100)}% ou mais das
                  perguntas de base desbloqueia o selo “Eu consigo…” desta
                  unidade.
                </li>
                <li>
                  O resultado fica salvo neste aparelho, junto com o resto do
                  seu progresso.
                </li>
              </ul>
            </div>
          ) : null}

          {screen === "practice" && item && activity ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                    {activityKindLabel[activity.kind]}
                  </p>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide ${
                      item.role === "reforco"
                        ? "bg-sun-soft text-sun-dark"
                        : "bg-line/60 text-muted"
                    }`}
                  >
                    {item.role === "reforco"
                      ? `reforço · ${item.lessonTitle}`
                      : item.lessonTitle}
                  </span>
                  {activity.kind !== "dictation" &&
                  activity.kind !== "speak" &&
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
                checkpoint adaptativo concluído
              </p>

              <p className="mt-2 font-display text-5xl font-semibold tracking-tight">
                {baseCorrect}
                <span className="text-muted"> de {baseTotal}</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                certas de primeira nas perguntas de base
                {added > 0
                  ? ` · ${added} ${added === 1 ? "reforço" : "reforços"} no caminho`
                  : " · nenhum reforço precisou entrar"}
              </p>

              <div
                className={`mt-5 rounded-2xl border-2 p-5 ${
                  passed
                    ? "border-leaf bg-leaf-soft"
                    : "border-sun bg-sun-soft"
                }`}
              >
                <p
                  className={`font-mono text-[0.65rem] uppercase tracking-wider ${
                    passed ? "text-leaf-dark" : "text-sun-dark"
                  }`}
                >
                  {passed ? "selo desbloqueado" : "quase lá"}
                </p>
                <p className="mt-2 text-[1rem] font-medium leading-relaxed text-ink">
                  {passed
                    ? `Eu consigo ${badgeText}`
                    : `Você precisa de ${Math.ceil(
                        baseTotal * ADAPTIVE_PASS_RATIO,
                      )} acertos de primeira para o selo. Revise a lição que pesou e tente de novo.`}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border-2 border-line bg-surface p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                  por lição
                </p>
                <ul className="mt-3 divide-y divide-line">
                  {lessonRows.map((row) => (
                    <li
                      key={row.slug}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <span className="text-[0.95rem] leading-snug">
                        {row.title}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-[0.75rem] ${
                          row.right === row.total
                            ? "text-leaf-dark"
                            : "text-pen"
                        }`}
                      >
                        {row.right}/{row.total}
                      </span>
                    </li>
                  ))}
                </ul>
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
                Começar o checkpoint
              </button>
              <Link href={unitHref} className="btn-outline">
                Voltar
              </Link>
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
                    {cursor + 1 < queue.length ? "Continuar" : "Ver o resultado"}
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
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        Um reforço de “{item?.lessonTitle}” entra logo depois
                        desta atividade.
                      </p>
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
              <Link href="/progresso" className="btn-solid sm:flex-1">
                Ver meus selos
              </Link>
              <button type="button" onClick={start} className="btn-outline">
                Refazer
              </button>
              <Link href={unitHref} className="btn-outline">
                Voltar
              </Link>
            </div>
          ) : null}
        </div>
      </div>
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

"use client";

import { useRef } from "react";
import type {
  Activity,
  BuildActivity,
  ChoiceActivity,
  ContextActivity,
  DictationActivity,
  InviteActivity,
  InviteMove,
  NarrativeActivity,
  OrderActivity,
  SpeakActivity,
  TransformActivity,
  TypeActivity,
} from "@/lib/curriculum/types";
import { countWords, evaluateChecklist } from "@/lib/writing";
import {
  isBuildCorrect,
  matchesAnswer,
  normalizeAnswer,
  speechMatch,
} from "@/lib/lesson-check";
import { MeetingView } from "./meeting";
import { SpeakPractice } from "./pronunciation";
import { SpeakButton } from "./speak-button";

export const activityKindLabel: Record<Activity["kind"], string> = {
  choice: "escolha pelo sentido",
  build: "monte a frase",
  type: "complete digitando",
  dictation: "ouça e escreva",
  speak: "fale no microfone",
  order: "ordene a conversa",
  context: "responda em contexto",
  transform: "transforme a frase",
  meeting: "ouça a reunião e responda",
  narrative: "narrativa em 5 frases",
  invite: "mensagem de convite",
};

export const inviteMoveLabel: Record<InviteMove, string> = {
  invite: "fazer o convite",
  accept: "aceitar o convite",
  decline: "recusar o convite",
};

export const transformTargetLabel: Record<
  TransformActivity["target"],
  string
> = {
  affirmative: "afirmativa",
  negative: "negativa",
  question: "pergunta",
};

export type Draft =
  | { kind: "choice"; selected: number | null }
  | { kind: "build"; picked: number[] }
  | { kind: "type"; value: string }
  | { kind: "dictation"; value: string }
  | { kind: "speak"; heard: string | null }
  | { kind: "order"; picked: number[]; size: number }
  | { kind: "context"; value: string }
  | { kind: "transform"; value: string }
  | { kind: "meeting"; selected: number | null }
  | { kind: "narrative"; values: string[] }
  | { kind: "invite"; value: string };

export function emptyDraft(activity: Activity): Draft {
  if (activity.kind === "choice") return { kind: "choice", selected: null };
  if (activity.kind === "build") return { kind: "build", picked: [] };
  if (activity.kind === "dictation") return { kind: "dictation", value: "" };
  if (activity.kind === "speak") return { kind: "speak", heard: null };
  if (activity.kind === "order") {
    return { kind: "order", picked: [], size: activity.bank.length };
  }
  if (activity.kind === "context") return { kind: "context", value: "" };
  if (activity.kind === "transform") {
    return { kind: "transform", value: "" };
  }
  if (activity.kind === "meeting") {
    return { kind: "meeting", selected: null };
  }
  if (activity.kind === "narrative") {
    return {
      kind: "narrative",
      values: activity.lines.map(() => ""),
    };
  }
  if (activity.kind === "invite") return { kind: "invite", value: "" };
  return { kind: "type", value: "" };
}

export function draftReady(draft: Draft) {
  if (draft.kind === "choice") return draft.selected !== null;
  if (draft.kind === "build") return draft.picked.length > 0;
  if (draft.kind === "speak") return Boolean(draft.heard?.trim());
  if (draft.kind === "meeting") return draft.selected !== null;
  if (draft.kind === "narrative") {
    return (
      draft.values.length > 0 &&
      draft.values.every((value) => value.trim().length > 0)
    );
  }
  if (draft.kind === "invite") {
    return draft.value.trim().length > 0;
  }
  if (draft.kind === "order") {
    return draft.size > 0 && draft.picked.length === draft.size;
  }
  return draft.value.trim().length > 0;
}

export function draftCorrect(activity: Activity, draft: Draft) {
  if (activity.kind === "choice" && draft.kind === "choice") {
    return draft.selected === activity.answer;
  }
  if (activity.kind === "build" && draft.kind === "build") {
    return isBuildCorrect(
      activity,
      draft.picked.map((token) => activity.bank[token]),
    );
  }
  if (activity.kind === "type" && draft.kind === "type") {
    return matchesAnswer(activity.answer, draft.value);
  }
  if (activity.kind === "dictation" && draft.kind === "dictation") {
    return matchesAnswer(activity.answer, draft.value);
  }
  if (activity.kind === "speak" && draft.kind === "speak") {
    if (!draft.heard?.trim()) return false;
    return speechMatch(activity.audio, draft.heard, activity.minMatch ?? 0.7).ok;
  }
  if (activity.kind === "order" && draft.kind === "order") {
    if (draft.picked.length !== draft.size) return false;
    const given = draft.picked
      .map((token) => activity.bank[token])
      .join(" ");
    return normalizeAnswer(given) === normalizeAnswer(activity.answer.join(" "));
  }
  if (activity.kind === "context" && draft.kind === "context") {
    return matchesAnswer(activity.answer, draft.value);
  }
  if (activity.kind === "transform" && draft.kind === "transform") {
    return matchesAnswer(activity.answer, draft.value);
  }
  if (activity.kind === "meeting" && draft.kind === "meeting") {
    return draft.selected === activity.answer;
  }
  if (activity.kind === "narrative" && draft.kind === "narrative") {
    return activity.lines.every((line, index) =>
      matchesAnswer(line.answer, draft.values[index] ?? ""),
    );
  }
  if (activity.kind === "invite" && draft.kind === "invite") {
    return inviteReady(activity, draft.value);
  }
  return false;
}

/** O convite pode ser conferido: palavras suficientes e todos os itens do checklist. */
export function inviteReady(activity: InviteActivity, value: string) {
  if (countWords(value) < activity.minWords) return false;
  return evaluateChecklist(value, activity.checklist).every((item) => item.met);
}

/**
 * A frase inteira como se ouve: o espaço vazio entra com a resposta, e nas
 * atividades de escolha toca a opção certa (ou a frase montada com ela).
 */
export function spokenSentence(activity: Activity): string {
  if (activity.kind === "build" || activity.kind === "order") {
    return activity.answer.join(" ");
  }
  if (activity.kind === "dictation" || activity.kind === "speak") {
    return activity.audio;
  }
  if (activity.kind === "context") return activity.context;
  if (activity.kind === "meeting") {
    return activity.lines.map((line) => line.text).join(" ");
  }
  if (activity.kind === "narrative") {
    return activity.lines[0]?.answer[0] ?? "";
  }
  if (activity.kind === "invite") return activity.samples[0] ?? "";

  if (activity.kind === "choice") {
    const option = activity.options[activity.answer];
    return activity.prompt.includes("___")
      ? activity.prompt.replace("___", option)
      : option;
  }

  return activity.prompt.includes("___")
    ? activity.prompt.replace("___", activity.answer[0])
    : activity.answer[0];
}

/** A resposta certa, para mostrar depois do erro. */
export function answerText(activity: Activity): string {
  if (activity.kind === "type") return activity.answer[0];
  if (activity.kind === "dictation") return activity.answer[0];
  if (activity.kind === "transform") return activity.answer[0];
  if (activity.kind === "speak") return activity.audio;
  if (activity.kind === "build" || activity.kind === "order") {
    return activity.answer.join(" ");
  }
  if (activity.kind === "context") return activity.answer[0];
  if (activity.kind === "meeting") return activity.options[activity.answer];
  if (activity.kind === "narrative") {
    return activity.lines.map((line) => line.answer[0]).join("\n");
  }
  if (activity.kind === "invite") return activity.samples.join("\n");
  return activity.options[activity.answer];
}

type ViewProps = {
  activity: Activity;
  draft: Draft;
  locked: boolean;
  onDraft: (draft: Draft) => void;
};

export function ActivityView({ activity, draft, locked, onDraft }: ViewProps) {
  if (activity.kind === "choice" && draft.kind === "choice") {
    return (
      <ChoiceView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "build" && draft.kind === "build") {
    return (
      <BuildView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "type" && draft.kind === "type") {
    return (
      <TypeView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "dictation" && draft.kind === "dictation") {
    return (
      <DictationView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "speak" && draft.kind === "speak") {
    return (
      <SpeakView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "order" && draft.kind === "order") {
    return (
      <OrderView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "context" && draft.kind === "context") {
    return (
      <ContextView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "transform" && draft.kind === "transform") {
    return (
      <TransformView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "meeting" && draft.kind === "meeting") {
    return (
      <MeetingView
        activity={activity}
        selected={draft.selected}
        locked={locked}
        onSelect={(index) => onDraft({ kind: "meeting", selected: index })}
      />
    );
  }
  if (activity.kind === "narrative" && draft.kind === "narrative") {
    return (
      <NarrativeView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  if (activity.kind === "invite" && draft.kind === "invite") {
    return (
      <InviteView
        activity={activity}
        draft={draft}
        locked={locked}
        onDraft={onDraft}
      />
    );
  }
  return null;
}

function ChoiceView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: ChoiceActivity;
  draft: { kind: "choice"; selected: number | null };
}) {
  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <ul className="mt-5 space-y-2.5">
        {activity.options.map((option, index) => {
          const isSelected = draft.selected === index;
          const isAnswer = index === activity.answer;
          const showRight = locked && isAnswer;
          const showWrong = locked && isSelected && !isAnswer;

          const tone = showRight
            ? "border-leaf bg-leaf-soft"
            : showWrong
              ? "border-pen bg-pen/10"
              : isSelected
                ? "border-ink bg-marker/25"
                : "border-line bg-surface hover:border-ink/40";

          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => {
                  if (!locked) {
                    onDraft({ kind: "choice", selected: index });
                  }
                }}
                disabled={locked}
                aria-pressed={isSelected}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition disabled:cursor-default ${tone}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-semibold ${
                    showRight
                      ? "bg-leaf text-white"
                      : showWrong
                        ? "bg-pen text-white"
                        : isSelected
                          ? "bg-ink text-paper"
                          : "bg-line text-ink"
                  }`}
                >
                  {showRight ? "✓" : showWrong ? "×" : String.fromCharCode(97 + index)}
                </span>
                <span className="text-[1rem] leading-snug">{option}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function BuildView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: BuildActivity;
  draft: { kind: "build"; picked: number[] };
}) {
  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <div
        aria-label="sua frase"
        className="mt-5 flex min-h-[3.5rem] flex-wrap content-start items-start gap-2 rounded-2xl border-2 border-dashed border-line bg-surface p-3"
      >
        {draft.picked.length === 0 ? (
          <span className="font-mono text-[0.7rem] uppercase tracking-wide text-muted">
            toque nas palavras, na ordem
          </span>
        ) : (
          draft.picked.map((token, order) => (
            <button
              key={`${token}-${order}`}
              type="button"
              disabled={locked}
              onClick={() =>
                onDraft({
                  kind: "build",
                  picked: draft.picked.filter((_, position) => position !== order),
                })
              }
              className="rounded-full border-2 border-ink bg-paper px-3 py-1 text-[0.95rem] leading-snug"
            >
              {activity.bank[token]}
            </button>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {activity.bank.map((word, index) => {
          const used = draft.picked.includes(index);

          return (
            <button
              key={`${word}-${index}`}
              type="button"
              disabled={locked || used}
              onClick={() =>
                onDraft({ kind: "build", picked: [...draft.picked, index] })
              }
              className={`rounded-full border-2 px-3.5 py-1.5 text-[0.95rem] leading-snug transition ${
                used
                  ? "border-line bg-line/40 text-line"
                  : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TypeView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: TypeActivity;
  draft: { kind: "type"; value: string };
}) {
  const gap = activity.prompt.indexOf("___");
  const inline = gap >= 0;
  const before = inline ? activity.prompt.slice(0, gap) : activity.prompt;
  const after = inline ? activity.prompt.slice(gap + 3) : "";

  const inputClass =
    "rounded-xl border-2 border-line bg-surface text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70";

  return (
    <div>
      {inline ? (
        <p className="text-[1.15rem] font-medium leading-relaxed tracking-tight sm:text-[1.35rem]">
          {before}
          <input
            value={draft.value}
            onChange={(event) =>
              onDraft({ kind: "type", value: event.target.value })
            }
            disabled={locked}
            aria-label="sua resposta"
            autoComplete="off"
            spellCheck={false}
            className={`mx-1.5 w-28 px-2 py-1 text-center font-mono text-[1.05rem] sm:w-32 ${inputClass}`}
          />
          {after}
        </p>
      ) : (
        <div>
          <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
            {before}
          </p>
          <input
            value={draft.value}
            onChange={(event) =>
              onDraft({ kind: "type", value: event.target.value })
            }
            disabled={locked}
            aria-label="sua resposta"
            autoComplete="off"
            spellCheck={false}
            placeholder="digite em inglês"
            className={`mt-4 w-full px-4 py-3 font-mono text-[1.05rem] ${inputClass}`}
          />
        </div>
      )}
    </div>
  );
}

function DictationView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: DictationActivity;
  draft: { kind: "dictation"; value: string };
}) {
  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <SpeakButton text={activity.audio} label="ouvir o áudio" />
        <span className="text-sm text-muted">
          toque quantas vezes precisar, antes de escrever
        </span>
      </div>

      <input
        value={draft.value}
        onChange={(event) =>
          onDraft({ kind: "dictation", value: event.target.value })
        }
        disabled={locked}
        aria-label="sua transcrição"
        autoComplete="off"
        spellCheck={false}
        placeholder="escreva em inglês o que você ouviu"
        className="mt-4 w-full rounded-xl border-2 border-line bg-surface px-4 py-3 font-mono text-[1.05rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
      />
    </div>
  );
}

function OrderView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: OrderActivity;
  draft: { kind: "order"; picked: number[]; size: number };
}) {
  const right = locked && draftCorrect(activity, draft);
  const pickedClass = locked
    ? right
      ? "border-leaf bg-leaf-soft"
      : "border-pen bg-pen/10"
    : "border-ink bg-paper";

  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <ol
        aria-label="seu diálogo"
        className="mt-5 min-h-[4rem] space-y-2 rounded-2xl border-2 border-dashed border-line bg-surface p-3"
      >
        {draft.picked.length === 0 ? (
          <li className="font-mono text-[0.7rem] uppercase tracking-wide text-muted">
            toque nas falas, na ordem
          </li>
        ) : (
          draft.picked.map((token, order) => (
            <li key={`${token}-${order}`}>
              <button
                type="button"
                disabled={locked}
                onClick={() =>
                  onDraft({
                    kind: "order",
                    size: draft.size,
                    picked: draft.picked.filter(
                      (_, position) => position !== order,
                    ),
                  })
                }
                className={`flex w-full items-start gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left text-[0.95rem] leading-snug transition ${pickedClass}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[0.7rem] text-paper">
                  {order + 1}
                </span>
                <span>{activity.bank[token]}</span>
              </button>
            </li>
          ))
        )}
      </ol>

      <div className="mt-4 flex flex-col gap-2">
        {activity.bank.map((line, index) => {
          const used = draft.picked.includes(index);

          return (
            <button
              key={`${line}-${index}`}
              type="button"
              disabled={locked || used}
              onClick={() =>
                onDraft({
                  kind: "order",
                  size: draft.size,
                  picked: [...draft.picked, index],
                })
              }
              className={`rounded-2xl border-2 px-3.5 py-2.5 text-left text-[0.95rem] leading-snug transition ${
                used
                  ? "border-line bg-line/40 text-line"
                  : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              {line}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ContextView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: ContextActivity;
  draft: { kind: "context"; value: string };
}) {
  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <div className="mt-4 rounded-2xl rounded-tl-sm border-2 border-line bg-paper px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
            você ouve
          </p>
          <SpeakButton text={activity.context} label="ouvir a fala" />
        </div>
        <p className="mt-1.5 font-display text-[1.1rem] font-medium leading-snug tracking-tight sm:text-[1.25rem]">
          {activity.context}
        </p>
      </div>

      <input
        value={draft.value}
        onChange={(event) =>
          onDraft({ kind: "context", value: event.target.value })
        }
        disabled={locked}
        aria-label="sua resposta"
        autoComplete="off"
        spellCheck={false}
        placeholder="responda em inglês"
        className="mt-4 w-full rounded-xl border-2 border-line bg-surface px-4 py-3 font-mono text-[1.05rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
      />
    </div>
  );
}

function TransformView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: TransformActivity;
  draft: { kind: "transform"; value: string };
}) {
  const target = transformTargetLabel[activity.target];

  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <div className="mt-4 rounded-2xl rounded-tl-sm border-2 border-line bg-paper px-4 py-3">
        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
          frase de partida
        </p>
        <p className="mt-1.5 font-display text-[1.1rem] font-medium leading-snug tracking-tight sm:text-[1.25rem]">
          {activity.source}
        </p>
      </div>

      <p className="mt-3 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
        <span aria-hidden>→</span>
        agora na forma {target}
      </p>

      <input
        value={draft.value}
        onChange={(event) =>
          onDraft({ kind: "transform", value: event.target.value })
        }
        disabled={locked}
        aria-label="sua frase transformada"
        autoComplete="off"
        spellCheck={false}
        placeholder={`escreva a frase na forma ${target}`}
        className="mt-3 w-full rounded-xl border-2 border-line bg-surface px-4 py-3 font-mono text-[1.05rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
      />
    </div>
  );
}

function NarrativeView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: NarrativeActivity;
  draft: { kind: "narrative"; values: string[] };
}) {
  const results = activity.lines.map((line, index) =>
    matchesAnswer(line.answer, draft.values[index] ?? ""),
  );
  const right = results.filter(Boolean).length;

  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
        {activity.scene}
      </p>

      {locked ? (
        <p
          aria-live="polite"
          className={`mt-3 font-mono text-[0.7rem] uppercase tracking-wide ${
            right === activity.lines.length ? "text-leaf-dark" : "text-pen"
          }`}
        >
          {right} de {activity.lines.length} frases certas
        </p>
      ) : null}

      <ol className="mt-4 space-y-3">
        {activity.lines.map((line, index) => {
          const value = draft.values[index] ?? "";
          const met = locked && results[index];
          const wrong = locked && !results[index];

          return (
            <li
              key={`${activity.id}-${index}`}
              className={`rounded-2xl border-2 px-3.5 py-3 ${
                met
                  ? "border-leaf bg-leaf-soft"
                  : wrong
                    ? "border-pen bg-pen/5"
                    : "border-line bg-paper"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.65rem] ${
                    met
                      ? "bg-leaf text-white"
                      : wrong
                        ? "bg-pen text-white"
                        : "bg-line text-ink"
                  }`}
                >
                  {met ? "✓" : wrong ? "×" : index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor={`${activity.id}-line-${index}`}
                    className="block text-[0.95rem] font-medium leading-snug"
                  >
                    {line.cue}
                  </label>
                  <p className="mt-0.5 font-mono text-[0.7rem] leading-relaxed text-muted">
                    {line.hint}
                  </p>
                </div>
              </div>

              <input
                id={`${activity.id}-line-${index}`}
                value={value}
                onChange={(event) => {
                  const values = activity.lines.map(
                    (_, position) => draft.values[position] ?? "",
                  );
                  values[index] = event.target.value;
                  onDraft({ kind: "narrative", values });
                }}
                disabled={locked}
                aria-label={`frase ${index + 1}: ${line.cue}`}
                autoComplete="off"
                spellCheck={false}
                placeholder="escreva em inglês"
                className="mt-2 w-full rounded-xl border-2 border-line bg-surface px-3 py-2 font-mono text-[0.95rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
              />

              {wrong ? (
                <p className="mt-1.5 text-sm leading-relaxed text-pen">
                  assim: {line.answer[0]}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function InviteView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: InviteActivity;
  draft: { kind: "invite"; value: string };
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const words = countWords(draft.value);
  const checks = evaluateChecklist(draft.value, activity.checklist);
  const metCount = checks.filter((item) => item.met).length;
  const total = activity.checklist.length;
  const enough = words >= activity.minWords;

  function insertPhrase(phrase: string) {
    if (locked) return;

    const field = textareaRef.current;
    const focused =
      typeof document !== "undefined" && document.activeElement === field;
    const text = draft.value;
    let next = text;
    let caret = text.length;

    if (field && focused) {
      const start = field.selectionStart ?? text.length;
      const end = field.selectionEnd ?? start;
      const before = text.slice(0, start);
      const after = text.slice(end);
      const glue = before.length > 0 && !/[\s\n]$/.test(before) ? " " : "";
      const inserted = glue + phrase;
      next = before + inserted + after;
      caret = start + inserted.length;
    } else {
      const glue = text.length > 0 && !text.endsWith("\n") ? "\n" : "";
      next = text + glue + phrase;
      caret = next.length;
    }

    onDraft({ kind: "invite", value: next });

    requestAnimationFrame(() => {
      const target = textareaRef.current;
      if (!target) return;
      target.focus();
      target.setSelectionRange(caret, caret);
    });
  }

  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <div className="mt-4 rounded-2xl rounded-tl-sm border-2 border-line bg-paper px-4 py-3">
        <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
          a situação · {inviteMoveLabel[activity.move]}
        </p>
        <p className="mt-1.5 text-[0.95rem] leading-relaxed">
          {activity.situation}
        </p>
      </div>

      {locked ? (
        <p
          aria-live="polite"
          className={`mt-3 font-mono text-[0.7rem] uppercase tracking-wide ${
            metCount === total ? "text-leaf-dark" : "text-pen"
          }`}
        >
          {metCount} de {total} itens do checklist na sua mensagem
        </p>
      ) : null}

      <label
        htmlFor={`${activity.id}-message`}
        className="mt-4 block font-mono text-[0.65rem] uppercase tracking-wider text-muted"
      >
        sua mensagem
      </label>
      <textarea
        id={`${activity.id}-message`}
        ref={textareaRef}
        value={draft.value}
        onChange={(event) =>
          onDraft({ kind: "invite", value: event.target.value })
        }
        disabled={locked}
        aria-label="sua mensagem"
        rows={5}
        autoComplete="off"
        spellCheck={false}
        placeholder="escreva a mensagem em inglês"
        className="mt-2 min-h-[7.5rem] w-full resize-y rounded-xl border-2 border-line bg-surface px-3.5 py-2.5 font-mono text-[0.95rem] leading-relaxed text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
      />

      <p
        className={`mt-1.5 font-mono text-[0.7rem] ${
          enough ? "text-leaf-dark" : "text-muted"
        }`}
      >
        {words} {words === 1 ? "palavra" : "palavras"} · mínimo{" "}
        {activity.minWords}
      </p>

      {!locked ? (
        <>
          <ul
            aria-label="checklist da mensagem"
            className="mt-4 space-y-2"
          >
            {checks.map((item) => (
              <li
                key={item.id}
                className={`flex items-start gap-2.5 rounded-xl border-2 p-2.5 ${
                  item.met
                    ? "border-leaf bg-leaf-soft"
                    : "border-line bg-paper"
                }`}
              >
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-semibold ${
                    item.met ? "bg-leaf text-white" : "bg-line/70 text-muted"
                  }`}
                >
                  {item.met ? "✓" : "·"}
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-[0.9rem] font-medium leading-snug ${
                      item.met ? "text-ink" : "text-ink/80"
                    }`}
                  >
                    {item.label}
                    <span className="sr-only">
                      {item.met ? " — feito" : " — falta"}
                    </span>
                  </p>
                  {!item.met ? (
                    <p className="mt-0.5 text-[0.8rem] leading-relaxed text-muted">
                      {item.cue}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4" aria-label="frases prontas">
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              frases prontas · toque para inserir
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {activity.bank.map((phrase) => (
                <button
                  key={phrase.en}
                  type="button"
                  onClick={() => insertPhrase(phrase.en)}
                  aria-label={`usar a frase: ${phrase.en}`}
                  title={phrase.pt}
                  className="rounded-full border-2 border-line bg-paper px-3 py-1.5 text-left text-[0.85rem] leading-snug transition hover:border-ink"
                >
                  {phrase.en}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-4">
          <ul className="space-y-2">
            {checks.map((item) => (
              <li
                key={item.id}
                className={`flex items-start gap-2.5 rounded-xl border-2 p-2.5 ${
                  item.met
                    ? "border-leaf bg-leaf-soft"
                    : "border-pen bg-pen/5"
                }`}
              >
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-semibold ${
                    item.met ? "bg-leaf text-white" : "bg-pen text-white"
                  }`}
                >
                  {item.met ? "✓" : "×"}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.9rem] font-medium leading-snug">
                    {item.label}
                  </p>
                  {!item.met ? (
                    <p className="mt-0.5 text-[0.8rem] leading-relaxed text-pen">
                      faltou: {item.cue}
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
            como outra pessoa escreveria
          </p>
          <ul className="mt-2 space-y-2">
            {activity.samples.map((sample) => (
              <li
                key={sample}
                className="rounded-xl border-l-4 border-marker bg-paper p-3 text-[0.92rem] leading-relaxed"
              >
                {sample}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function SpeakView({
  activity,
  draft,
  locked,
  onDraft,
}: ViewProps & {
  activity: SpeakActivity;
  draft: { kind: "speak"; heard: string | null };
}) {
  return (
    <div>
      <p className="text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>

      <p className="mt-4 font-display text-xl font-medium leading-snug tracking-tight sm:text-2xl">
        {activity.audio}
      </p>

      <SpeakPractice
        target={activity.audio}
        heard={draft.heard}
        onHeard={(text) => onDraft({ kind: "speak", heard: text })}
        locked={locked}
      />
    </div>
  );
}

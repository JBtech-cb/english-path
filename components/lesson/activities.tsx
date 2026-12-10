"use client";

import type {
  Activity,
  BuildActivity,
  ChoiceActivity,
  DictationActivity,
  SpeakActivity,
  TypeActivity,
} from "@/lib/curriculum/types";
import { isBuildCorrect, matchesAnswer, speechMatch } from "@/lib/lesson-check";
import { SpeakPractice } from "./pronunciation";
import { SpeakButton } from "./speak-button";

export const activityKindLabel: Record<Activity["kind"], string> = {
  choice: "escolha pelo sentido",
  build: "monte a frase",
  type: "complete digitando",
  dictation: "ouça e escreva",
  speak: "fale no microfone",
};

export type Draft =
  | { kind: "choice"; selected: number | null }
  | { kind: "build"; picked: number[] }
  | { kind: "type"; value: string }
  | { kind: "dictation"; value: string }
  | { kind: "speak"; heard: string | null };

export function emptyDraft(activity: Activity): Draft {
  if (activity.kind === "choice") return { kind: "choice", selected: null };
  if (activity.kind === "build") return { kind: "build", picked: [] };
  if (activity.kind === "dictation") return { kind: "dictation", value: "" };
  if (activity.kind === "speak") return { kind: "speak", heard: null };
  return { kind: "type", value: "" };
}

export function draftReady(draft: Draft) {
  if (draft.kind === "choice") return draft.selected !== null;
  if (draft.kind === "build") return draft.picked.length > 0;
  if (draft.kind === "speak") return Boolean(draft.heard?.trim());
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
  return false;
}

/**
 * A frase inteira como se ouve: o espaço vazio entra com a resposta, e nas
 * atividades de escolha toca a opção certa (ou a frase montada com ela).
 */
export function spokenSentence(activity: Activity): string {
  if (activity.kind === "build") return activity.answer.join(" ");
  if (activity.kind === "dictation" || activity.kind === "speak") {
    return activity.audio;
  }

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
  if (activity.kind === "speak") return activity.audio;
  if (activity.kind === "build") return activity.answer.join(" ");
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

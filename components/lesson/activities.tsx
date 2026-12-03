"use client";

import { useState } from "react";
import type {
  Activity,
  BuildActivity,
  ChoiceActivity,
  TypeActivity,
} from "@/lib/curriculum/types";
import { isBuildCorrect, isTypeCorrect } from "@/lib/lesson-check";
import { PenCheck } from "./pen-check";

export const activityKindLabel: Record<Activity["kind"], string> = {
  choice: "escolher pelo sentido",
  build: "montar a frase",
  type: "digitar",
};

/** A resposta certa para mostrar depois do erro (escolha já marca na lista). */
export function answerText(activity: Activity): string | null {
  if (activity.kind === "type") return activity.answer[0];
  if (activity.kind === "build") return activity.answer.join(" ");
  return null;
}

type ActivityProps<T extends Activity> = {
  activity: T;
  locked: boolean;
  onSubmit: (correct: boolean) => void;
};

export function ActivityView({
  activity,
  locked,
  onSubmit,
}: {
  activity: Activity;
  locked: boolean;
  onSubmit: (correct: boolean) => void;
}) {
  if (activity.kind === "choice") {
    return (
      <ChoiceView activity={activity} locked={locked} onSubmit={onSubmit} />
    );
  }
  if (activity.kind === "build") {
    return <BuildView activity={activity} locked={locked} onSubmit={onSubmit} />;
  }
  return <TypeView activity={activity} locked={locked} onSubmit={onSubmit} />;
}

function ChoiceView({ activity, locked, onSubmit }: ActivityProps<ChoiceActivity>) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div>
      <p className="text-[1.05rem] leading-relaxed tracking-tight sm:text-[1.15rem]">
        {activity.prompt}
      </p>

      <ul className="mt-5 rows border-b border-line">
        {activity.options.map((option, index) => {
          const isSelected = selected === index;
          const isAnswer = index === activity.answer;

          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => {
                  if (!locked) setSelected(index);
                }}
                disabled={locked}
                aria-pressed={isSelected}
                className="flex w-full items-center gap-4 py-3 text-left disabled:cursor-default"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center font-mono text-[0.7rem] ${
                    isSelected
                      ? "bg-ink text-paper"
                      : "border border-line text-muted"
                  }`}
                >
                  {locked && isAnswer ? (
                    <PenCheck />
                  ) : (
                    String.fromCharCode(97 + index)
                  )}
                </span>
                <span
                  className={
                    isSelected || (locked && isAnswer)
                      ? "text-[0.95rem] font-medium text-ink"
                      : "text-[0.95rem] text-muted"
                  }
                >
                  {option}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {!locked ? (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (selected === null) return;
              onSubmit(selected === activity.answer);
            }}
            disabled={selected === null}
            className="btn-solid px-5 py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
          >
            conferir
          </button>
        </div>
      ) : null}
    </div>
  );
}

function BuildView({ activity, locked, onSubmit }: ActivityProps<BuildActivity>) {
  const [picked, setPicked] = useState<number[]>([]);

  return (
    <div>
      <p className="text-[1.05rem] leading-relaxed tracking-tight sm:text-[1.15rem]">
        {activity.prompt}
      </p>

      <div
        aria-label="sua frase"
        className="mt-5 flex min-h-[3rem] flex-wrap items-start gap-2 border-b border-line pb-2"
      >
        {picked.length === 0 ? (
          <span className="font-mono text-[0.7rem] text-muted">
            toque nas palavras abaixo, na ordem
          </span>
        ) : (
          picked.map((token, order) => (
            <button
              key={`${token}-${order}`}
              type="button"
              disabled={locked}
              onClick={() =>
                setPicked(picked.filter((_, position) => position !== order))
              }
              className="border border-ink bg-paper px-2.5 py-1 text-[0.95rem] leading-snug"
            >
              {activity.bank[token]}
            </button>
          ))
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {activity.bank.map((word, index) => {
          const used = picked.includes(index);

          return (
            <button
              key={`${word}-${index}`}
              type="button"
              disabled={locked || used}
              onClick={() => setPicked([...picked, index])}
              className={`border px-2.5 py-1 text-[0.95rem] leading-snug transition-colors ${
                used
                  ? "border-line text-line"
                  : "border-line text-ink hover:border-ink"
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>

      {!locked ? (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() =>
              onSubmit(
                isBuildCorrect(
                  activity,
                  picked.map((token) => activity.bank[token]),
                ),
              )
            }
            disabled={picked.length === 0}
            className="btn-solid px-5 py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
          >
            conferir
          </button>
        </div>
      ) : null}
    </div>
  );
}

function TypeView({ activity, locked, onSubmit }: ActivityProps<TypeActivity>) {
  const [value, setValue] = useState("");
  const gap = activity.prompt.indexOf("___");
  const inline = gap >= 0;
  const before = inline ? activity.prompt.slice(0, gap) : activity.prompt;
  const after = inline ? activity.prompt.slice(gap + 3) : "";

  function submit() {
    if (locked || !value.trim()) return;
    onSubmit(isTypeCorrect(activity, value));
  }

  const inputClass =
    "border-b border-dashed border-ink/50 bg-transparent text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-solid focus:border-ink disabled:border-solid disabled:border-ink";

  return (
    <div>
      {inline ? (
        <p className="text-[1.05rem] leading-relaxed tracking-tight sm:text-[1.15rem]">
          {before}
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submit();
            }}
            disabled={locked}
            aria-label="sua resposta"
            autoComplete="off"
            spellCheck={false}
            className={`mx-1 w-24 px-1 text-center font-mono text-[1rem] sm:w-28 ${inputClass}`}
          />
          {after}
        </p>
      ) : (
        <div>
          <p className="text-[1.05rem] leading-relaxed tracking-tight sm:text-[1.15rem]">
            {before}
          </p>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submit();
            }}
            disabled={locked}
            aria-label="sua resposta"
            autoComplete="off"
            spellCheck={false}
            placeholder="digite em inglês"
            className={`mt-5 w-full pb-2 font-mono text-[1.05rem] ${inputClass}`}
          />
        </div>
      )}

      {!locked ? (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={submit}
            disabled={!value.trim()}
            className="btn-solid px-5 py-2 text-[0.8rem] disabled:cursor-not-allowed disabled:opacity-40"
          >
            conferir
          </button>
        </div>
      ) : null}
    </div>
  );
}

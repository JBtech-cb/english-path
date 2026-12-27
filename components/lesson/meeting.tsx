"use client";

import { useEffect, useRef, useState } from "react";
import type { MeetingActivity } from "@/lib/curriculum/types";
import { canListen, speakDialogue } from "./speech";
import { SpeakButton } from "./speak-button";

type MeetingViewProps = {
  activity: MeetingActivity;
  selected: number | null;
  locked: boolean;
  onSelect: (index: number) => void;
};

/**
 * Escuta de reunião: toca as falas em sequência, com um tom de voz para cada
 * pessoa, deixa ouvir de novo e só mostra a transcrição se a pessoa pedir —
 * ou depois de responder, para conferir o que foi dito.
 */
export function MeetingView({
  activity,
  selected,
  locked,
  onSelect,
}: MeetingViewProps) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [showText, setShowText] = useState(false);
  const stopRef = useRef<null | (() => void)>(null);

  useEffect(() => {
    const ok = canListen();
    setSupported(ok);
    if (!ok) setShowText(true);

    return () => {
      stopRef.current?.();
      stopRef.current = null;
    };
  }, []);

  function stop() {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
    setActive(null);
  }

  function play() {
    if (playing) {
      stop();
      return;
    }

    setShowText(false);
    setDone(false);
    setActive(null);

    const stopPlayback = speakDialogue(activity.lines, {
      onTurn: (index) => {
        setActive(index);
        setDone(false);
      },
      onEnd: () => {
        setPlaying(false);
        setActive(null);
        setDone(true);
        stopRef.current = null;
      },
    });

    if (!stopPlayback) {
      setSupported(false);
      setShowText(true);
      return;
    }

    stopRef.current = stopPlayback;
    setPlaying(true);
  }

  const transcriptVisible = locked || showText || supported === false;
  const current = active !== null ? activity.lines[active] : null;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
            áudio de reunião · {activity.lines.length} falas
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight">
            {activity.title}
          </h3>
        </div>
        <span className="font-mono text-[0.65rem] uppercase tracking-wide text-muted">
          ouça quantas vezes precisar
        </span>
      </div>

      <div className="mt-4 rounded-2xl border-2 border-line bg-paper p-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={play}
            disabled={supported === false}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
              playing
                ? "bg-pen text-white"
                : "bg-leaf text-white hover:bg-leaf-dark"
            }`}
          >
            <span aria-hidden>{playing ? "■" : "▶"}</span>
            {playing ? "Parar" : done ? "Ouvir de novo" : "Ouvir a reunião"}
          </button>

          {supported === false ? (
            <p className="text-sm leading-snug text-muted">
              Este navegador não fala em voz alta — leia o que foi dito abaixo.
            </p>
          ) : (
            <p className="text-sm leading-snug text-muted" aria-live="polite">
              {current
                ? `Falando agora: ${current.speaker}`
                : "Cada pessoa fala com um tom de voz diferente."}
            </p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" aria-hidden>
          {activity.lines.map((line, index) => (
            <span
              key={`${line.speaker}-${index}`}
              className={`flex items-center gap-2 rounded-full border-2 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide transition ${
                active === index
                  ? "border-leaf bg-leaf-soft text-leaf-dark"
                  : "border-line bg-surface text-muted"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  active === index ? "bg-leaf" : "bg-line"
                }`}
              />
              {line.speaker}
            </span>
          ))}
        </div>

        {!locked ? (
          <button
            type="button"
            onClick={() => setShowText(!showText)}
            className="mt-4 font-mono text-[0.65rem] uppercase tracking-wide text-muted underline decoration-line underline-offset-4 transition hover:text-ink"
          >
            {showText ? "esconder o que foi dito" : "mostrar o que foi dito"}
          </button>
        ) : null}

        {transcriptVisible ? (
          <ul className="mt-3 space-y-2 border-t border-line pt-3">
            {activity.lines.map((line, index) => (
              <li
                key={`${line.speaker}-${index}`}
                className={`flex items-start justify-between gap-2 rounded-xl px-3 py-2 ${
                  active === index ? "bg-leaf-soft" : "bg-surface"
                }`}
              >
                <div className="min-w-0">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    {line.speaker}
                  </p>
                  <p className="mt-0.5 text-[0.95rem] leading-snug">
                    {line.text}
                  </p>
                </div>
                <SpeakButton
                  text={line.text}
                  label={`ouvir a fala de ${line.speaker}`}
                  className="h-8 w-8"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <p className="mt-5 text-[1.15rem] font-medium leading-snug tracking-tight sm:text-[1.35rem]">
        {activity.prompt}
      </p>
      <p className="mt-3 text-[1.05rem] font-medium leading-snug tracking-tight sm:text-[1.2rem]">
        {activity.question}
      </p>

      <ul className="mt-4 space-y-2.5">
        {activity.options.map((option, index) => {
          const isSelected = selected === index;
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
                  if (!locked) onSelect(index);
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
                  {showRight
                    ? "✓"
                    : showWrong
                      ? "×"
                      : String.fromCharCode(97 + index)}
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

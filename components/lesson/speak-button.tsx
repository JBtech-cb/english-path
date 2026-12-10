"use client";

import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { canListen, speak, stopSpeaking, warmUpVoices } from "./speech";

type SpeakButtonProps = {
  text: string;
  label?: string;
  rate?: number;
  className?: string;
  /** Mostra a palavra “Ouvir” ao lado do ícone, para ninguém confundir. */
  showLabel?: boolean;
};

export function SpeakButton({
  text,
  label = "ouvir em inglês",
  rate,
  className = "",
  showLabel = false,
}: SpeakButtonProps) {
  const [voice, setVoice] = useState<"loading" | "ready" | "none">("loading");
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    warmUpVoices();
    setVoice(canListen() ? "ready" : "none");
    return () => stopSpeaking();
  }, []);

  const silent = voice === "none";

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();

    if (silent) return;

    if (talking) {
      stopSpeaking();
      setTalking(false);
      return;
    }

    if (speak(text, { rate, onEnd: () => setTalking(false) })) {
      setTalking(true);
    } else {
      setVoice("none");
    }
  }

  const shape = showLabel
    ? "h-9 gap-1.5 rounded-full px-3 text-[0.8rem] font-semibold"
    : "h-9 w-9 rounded-full";

  const tone = silent
    ? "bg-line/40 text-muted/60"
    : talking
      ? "bg-sun text-ink"
      : showLabel
        ? "bg-leaf-soft text-leaf-dark hover:bg-leaf hover:text-white"
        : "bg-line/60 text-muted hover:bg-line hover:text-ink";

  const hint = silent ? "este navegador não fala em voz alta" : label;
  const word = talking ? "Parar" : "Ouvir";

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={silent}
      aria-label={hint}
      title={hint}
      className={`inline-flex shrink-0 items-center justify-center transition ${shape} ${tone} ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-4 w-4">
        <path d="M4 9.5h3.1L12 5.9v12.2l-4.9-3.6H4z" fill="currentColor" />
        {talking ? (
          <path
            d="M15.6 8.5a4.6 4.6 0 0 1 0 7M18.1 6a8 8 0 0 1 0 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M15.3 9.2a4.4 4.4 0 0 1 0 5.6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </svg>
      {showLabel ? <span>{silent ? "Sem voz" : word}</span> : null}
    </button>
  );
}

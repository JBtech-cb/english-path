"use client";

import { useEffect, useRef, useState } from "react";
import type { Lesson } from "@/lib/curriculum/types";
import { speechMatch } from "@/lib/lesson-check";
import { canSpeak, startListening, type ListenProblem } from "./speech";
import { SpeakButton } from "./speak-button";

type SpeakPracticeProps = {
  target: string;
  heard: string | null;
  onHeard: (text: string) => void;
  locked?: boolean;
};

/**
 * Fala no microfone e compara com a frase alvo. Quando o navegador não
 * transcreve, o campo de digitar aparece no lugar e a comparação é a mesma.
 */
export function SpeakPractice({
  target,
  heard,
  onHeard,
  locked = false,
}: SpeakPracticeProps) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const stopRef = useRef<null | (() => void)>(null);

  useEffect(() => {
    setSupported(canSpeak());
  }, []);

  useEffect(
    () => () => {
      stopRef.current?.();
    },
    [],
  );

  function stop() {
    stopRef.current?.();
    stopRef.current = null;
    setListening(false);
  }

  function start() {
    setProblem(null);
    setTyping(false);

    const stopListening = startListening({
      onTranscript: (text) => onHeard(text),
      onProblem: (issue: ListenProblem) => {
        setProblem(issue.message);
        if (issue.blocked) setTyping(true);
        setListening(false);
        stopRef.current = null;
      },
      onEnd: () => {
        setListening(false);
        stopRef.current = null;
      },
    });

    if (!stopListening) {
      setProblem("este navegador não transcreve a fala");
      setTyping(true);
      return;
    }

    stopRef.current = stopListening;
    setListening(true);
  }

  const match = heard ? speechMatch(target, heard) : null;
  const fallback = supported === false || typing;

  return (
    <div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <SpeakButton text={target} label="ouvir a frase" />
        {!locked && supported === true && !typing ? (
          <button
            type="button"
            onClick={listening ? stop : start}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              listening
                ? "bg-pen text-white"
                : "bg-leaf text-white hover:bg-leaf-dark"
            }`}
          >
            {listening ? "Ouvindo… toque para parar" : "Falar no microfone"}
          </button>
        ) : null}
      </div>

      {!locked && supported === true && !typing ? (
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Fale a frase inteira, devagar. O navegador escreve o que ouviu — nada é
          gravado.
        </p>
      ) : null}

      {problem ? (
        <p className="mt-2 text-sm leading-relaxed text-pen">{problem}.</p>
      ) : null}

      {fallback ? (
        <input
          value={heard ?? ""}
          onChange={(event) => onHeard(event.target.value)}
          disabled={locked}
          aria-label="o que você falou"
          autoComplete="off"
          spellCheck={false}
          placeholder="escreva em inglês o que você falou"
          className="mt-2 w-full rounded-xl border-2 border-line bg-paper px-3 py-2 font-mono text-[0.95rem] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink disabled:opacity-70"
        />
      ) : null}

      {heard && heard.trim() ? (
        <div className="mt-3 rounded-xl border-2 border-line bg-paper px-3 py-2.5">
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
            {fallback ? "o que você falou" : "o navegador ouviu"}
          </p>
          <p className="mt-1 text-[0.95rem] leading-snug">{heard}</p>

          {match ? (
            <>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {match.words.map((word, index) => (
                  <span
                    key={`${word.word}-${index}`}
                    className={`rounded-full px-2 py-0.5 text-[0.85rem] ${
                      word.hit
                        ? "bg-leaf-soft text-leaf-dark"
                        : "bg-pen/10 text-pen"
                    }`}
                  >
                    {word.word}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {match.matched} de {match.total} palavras reconhecidas.{" "}
                {match.ok
                  ? "Dá para entender a frase inteira."
                  : "Ouça de novo e repita só as palavras em vermelho."}
              </p>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** 3 frases da própria lição para treinar pronúncia no fim dela. */
export function PronunciationCoach({ lesson }: { lesson: Lesson }) {
  const sentences = coachSentences(lesson);

  if (sentences.length === 0) return null;

  return (
    <div>
      <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
        treine a pronúncia
      </p>
      <h2 className="mt-2 font-display text-lg font-semibold tracking-tight">
        Fale a frase e veja o que o navegador entendeu.
      </h2>
      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
        Leia em voz alta com o microfone aberto. O verde mostra as palavras que
        saíram, o vermelho as que ficaram de fora. Não é nota: é para ajustar o
        som antes de precisar dele numa conversa.
      </p>

      <ul className="mt-4 space-y-3">
        {sentences.map((sentence) => (
          <CoachCard key={sentence} sentence={sentence} />
        ))}
      </ul>
    </div>
  );
}

function CoachCard({ sentence }: { sentence: string }) {
  const [heard, setHeard] = useState<string | null>(null);

  return (
    <li className="rounded-2xl border-2 border-line bg-paper p-4">
      <p className="text-[1.05rem] font-medium leading-snug">{sentence}</p>
      <SpeakPractice target={sentence} heard={heard} onHeard={setHeard} />
    </li>
  );
}

function coachSentences(lesson: Lesson) {
  const candidates: string[] = [];

  for (const activity of lesson.activities) {
    if (activity.kind === "speak" || activity.kind === "dictation") {
      candidates.push(activity.audio);
    }
  }

  for (const section of lesson.notebook ?? []) {
    for (const example of section.examples ?? []) {
      candidates.push(example.en);
    }
  }

  const picked: string[] = [];
  const seen = new Set<string>();

  for (const candidate of candidates) {
    // Diálogo vira só a primeira fala: "Are you from Brazil?".
    const first = candidate.split("—")[0].trim();

    if (!first || !/\s/.test(first)) continue;
    if (/[_()]/.test(first)) continue;

    const key = first.toLowerCase();
    if (seen.has(key)) continue;

    seen.add(key);
    picked.push(first);
    if (picked.length === 3) break;
  }

  return picked;
}

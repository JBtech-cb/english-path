"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SpeakButton } from "@/components/lesson/speak-button";
import { loadProgress, recordWriting } from "@/lib/progress";
import {
  countWords,
  evaluateChecklist,
  loadWritingDraft,
  saveWritingDraft,
  type WritingRecord,
  type WritingTask,
} from "@/lib/writing";

type Phase = "edit" | "result";

type WritingStudioProps = {
  task: WritingTask;
  /** Chave do progresso e do rascunho: trabalho/trabalho/<missão>/escrita. */
  storageKey: string;
  /** Para onde o X leva. */
  exitHref: string;
  /** Dentro do player da missão: concluir chama isto em vez de navegar. */
  onFinish?: (result: { met: number; total: number }) => void;
  /** Fora do player: o botão principal vira um link. */
  finishHref?: string;
  finishLabel?: string;
  modeLabel?: string;
};

type Check = { id: string; label: string; cue: string; met: boolean };

function CheckItem({
  item,
  emptyMark = "·",
  pendingText,
}: {
  item: Check;
  emptyMark?: string;
  pendingText?: string;
}) {
  return (
    <li
      className={`flex items-start gap-2.5 rounded-xl border-2 p-3 ${
        item.met ? "border-leaf bg-leaf-soft" : "border-line bg-paper"
      }`}
    >
      <span
        aria-hidden
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-semibold ${
          item.met ? "bg-leaf text-white" : "bg-line/70 text-muted"
        }`}
      >
        {item.met ? "✓" : emptyMark}
      </span>
      <div className="min-w-0">
        <p
          className={`text-[0.9rem] font-medium leading-snug ${
            item.met ? "text-ink" : "text-ink/80"
          }`}
        >
          {item.label}
          {pendingText ? (
            <span className="sr-only">{item.met ? " — feito" : " — falta"}</span>
          ) : null}
        </p>
        {!item.met ? (
          <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
            {pendingText ? `${pendingText} ` : ""}
            {item.cue}
          </p>
        ) : null}
      </div>
    </li>
  );
}

export function WritingStudio({
  task,
  storageKey,
  exitHref,
  onFinish,
  finishHref,
  finishLabel,
  modeLabel,
}: WritingStudioProps) {
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [previous, setPrevious] = useState<WritingRecord | null>(null);
  const [phase, setPhase] = useState<Phase>("edit");
  const [result, setResult] = useState<{
    text: string;
    words: number;
  } | null>(null);
  const [groupIndex, setGroupIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const saved = loadProgress().writings?.[storageKey] ?? null;
    setPrevious(saved);
    setText(saved?.text ?? loadWritingDraft(storageKey));
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    saveWritingDraft(storageKey, text);
  }, [ready, storageKey, text]);

  const words = countWords(text);
  const checks = evaluateChecklist(text, task.checklist);
  const metCount = checks.filter((item) => item.met).length;
  const total = task.checklist.length;
  const canCheck = words >= task.minWords;
  const missingWords = Math.max(0, task.minWords - words);
  const activeGroup = task.phraseBank[groupIndex] ?? task.phraseBank[0];

  const resultChecks = result
    ? evaluateChecklist(result.text, task.checklist)
    : [];
  const resultMet = resultChecks.filter((item) => item.met).length;

  function insertPhrase(phrase: string) {
    const field = textareaRef.current;
    const focused = typeof document !== "undefined" && document.activeElement === field;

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

    setText(next);
    setPhase("edit");
    setResult(null);
    setCopied(false);

    requestAnimationFrame(() => {
      const target = textareaRef.current;
      if (!target) return;
      target.focus();
      target.setSelectionRange(caret, caret);
    });
  }

  function check() {
    if (!canCheck) return;

    const trimmed = text.trim();
    const met = checks.filter((item) => item.met).map((item) => item.id);

    recordWriting(storageKey, trimmed, met, total);
    setPrevious({ text: trimmed, met, total, doneAt: Date.now() });
    setResult({ text: trimmed, words: countWords(trimmed) });
    setPhase("result");
    setCopied(false);
  }

  function editText() {
    setPhase("edit");
    setResult(null);
    setCopied(false);

    requestAnimationFrame(() => {
      const target = textareaRef.current;
      if (!target) return;
      target.focus();
      const end = target.value.length;
      target.setSelectionRange(end, end);
    });
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(result?.text ?? text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative flex h-full flex-col bg-paper">
      <div className="border-b-2 border-line bg-surface">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link
            href={exitHref}
            aria-label="sair da escrita"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-line/60 text-lg leading-none text-muted transition hover:bg-line hover:text-ink"
          >
            ×
          </Link>

          <div className="flex flex-1 gap-1.5" aria-hidden>
            {task.checklist.map((item, index) => (
              <span
                key={item.id}
                className={`h-2 flex-1 rounded-full ${
                  phase === "result" || index < metCount ? "bg-leaf" : "bg-line"
                }`}
              />
            ))}
          </div>

          <span className="shrink-0 font-mono text-[0.7rem] text-muted">
            {phase === "result" ? "escrita conferida" : "escrita"}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
          {phase === "edit" ? (
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                {modeLabel ? `${modeLabel} · ` : ""}escrita guiada ·{" "}
                {task.minWords} a {task.maxWords} palavras
              </p>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                {task.title}
              </h1>

              <div className="mt-5 rounded-2xl border-l-4 border-marker bg-surface p-5">
                <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                  a situação
                </p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed">
                  {task.situation}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {task.prompt}
              </p>

              <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <div className="space-y-6">
                  <div className="rounded-2xl border-2 border-line bg-surface p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="writing-text"
                        className="font-mono text-[0.65rem] uppercase tracking-wider text-muted"
                      >
                        seu texto
                      </label>
                      <span
                        className={`font-mono text-[0.7rem] ${
                          words > task.maxWords
                            ? "text-pen"
                            : canCheck
                              ? "text-leaf-dark"
                              : "text-muted"
                        }`}
                      >
                        {words} {words === 1 ? "palavra" : "palavras"} · mínimo{" "}
                        {task.minWords}
                      </span>
                    </div>

                    <textarea
                      id="writing-text"
                      ref={textareaRef}
                      aria-label="seu texto"
                      value={text}
                      onChange={(event) => setText(event.target.value)}
                      rows={10}
                      spellCheck={false}
                      autoComplete="off"
                      placeholder="Comece a escrever em inglês…"
                      className="mt-3 min-h-[15rem] w-full resize-y rounded-xl border-2 border-line bg-paper px-4 py-3 font-mono text-[0.95rem] leading-relaxed text-ink outline-none transition placeholder:text-muted/60 focus:border-ink"
                    />

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {words > task.maxWords
                        ? `Passou de ${task.maxWords} palavras. Um texto mais curto costuma ser mais claro — dá para enxugar.`
                        : missingWords > 0
                          ? `Faltam ${missingWords} ${
                              missingWords === 1 ? "palavra" : "palavras"
                            } para poder conferir.`
                          : "Pode conferir. O rascunho fica salvo sozinho neste aparelho."}
                    </p>

                    {previous ? (
                      <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wide text-leaf-dark">
                        última versão salva: {previous.met.length} de{" "}
                        {previous.total} itens do checklist
                      </p>
                    ) : null}
                  </div>

                  <section
                    aria-label="banco de frases"
                    className="rounded-2xl border-2 border-line bg-surface p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold tracking-tight">
                        Banco de frases
                      </h2>
                      <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                        toque em “usar” para inserir
                      </p>
                    </div>

                    <div
                      role="group"
                      aria-label="grupos do banco de frases"
                      className="mt-3 flex flex-wrap gap-2"
                    >
                      {task.phraseBank.map((group, index) => (
                        <button
                          key={group.heading}
                          type="button"
                          onClick={() => setGroupIndex(index)}
                          aria-pressed={index === groupIndex}
                          className={`rounded-full border-2 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wide transition ${
                            index === groupIndex
                              ? "border-ink bg-marker text-ink"
                              : "border-line bg-paper text-muted hover:border-ink/40"
                          }`}
                        >
                          {group.heading}
                        </button>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {activeGroup.phrases.map((phrase) => (
                        <li
                          key={phrase.en}
                          className="rounded-xl border-2 border-line bg-paper p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[0.95rem] font-medium leading-snug">
                                {phrase.en}
                              </p>
                              <p className="mt-0.5 text-sm leading-snug text-muted">
                                {phrase.pt}
                              </p>
                            </div>
                            <SpeakButton
                              text={phrase.en}
                              label={`ouvir: ${phrase.en}`}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => insertPhrase(phrase.en)}
                            aria-label={`usar a frase: ${phrase.en}`}
                            className="mt-2 rounded-full bg-ink px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wide text-paper transition hover:bg-leaf-dark"
                          >
                            + usar
                          </button>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      A frase entra no lugar do cursor. Se o texto ainda não
                      estiver em foco, ela vai para o fim, em uma nova linha —
                      troque os “…” pelos seus dados.
                    </p>
                  </section>
                </div>

                <section
                  aria-label="checklist da escrita"
                  className="rounded-2xl border-2 border-line bg-surface p-4 sm:p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold tracking-tight">
                      Checklist
                    </h2>
                    <p
                      className="font-mono text-[0.7rem] text-muted"
                      aria-live="polite"
                    >
                      {metCount} de {total}
                    </p>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    O app marca cada item quando encontra no texto. Você pode
                    escrever do seu jeito.
                  </p>

                  <ul className="mt-4 space-y-3">
                    {checks.map((item) => (
                      <CheckItem key={item.id} item={item} />
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          ) : null}

          {phase === "result" && result ? (
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                {modeLabel ? `${modeLabel} · ` : ""}escrita guiada · conferida
              </p>

              <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl">
                Seu texto, item por item.
              </h1>

              <p className="mt-4 font-display text-5xl font-semibold tracking-tight">
                {resultMet}
                <span className="text-muted"> de {total}</span>
              </p>
              <p className="mt-1 text-sm text-muted">
                itens do checklist encontrados no seu texto
              </p>

              <div
                className={`mt-5 rounded-2xl border-2 p-4 ${
                  resultMet === total
                    ? "border-leaf bg-leaf-soft"
                    : "border-marker bg-marker-soft"
                }`}
              >
                <p className="text-[0.95rem] leading-relaxed">
                  {resultMet === total
                    ? "Checklist completo. O texto tem tudo o que essa situação pede."
                    : "Quase lá. Veja abaixo o que ainda falta e edite o texto se quiser — a escrita fica salva de qualquer jeito."}
                </p>
              </div>

              <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <div className="space-y-6">
                  <section className="rounded-2xl border-2 border-line bg-surface p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold tracking-tight">
                        Seu texto
                      </h2>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[0.7rem] text-muted">
                          {result.words} palavras
                        </span>
                        <SpeakButton text={result.text} label="ouvir seu texto" />
                        <button
                          type="button"
                          onClick={copyText}
                          className="rounded-full border-2 border-line bg-paper px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-wide transition hover:border-ink"
                        >
                          {copied ? "copiado" : "copiar"}
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap rounded-xl bg-paper p-4 font-mono text-[0.9rem] leading-relaxed">
                      {result.text}
                    </p>
                  </section>

                  <section className="rounded-2xl border-2 border-line bg-surface p-5">
                    <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      um exemplo parecido
                    </p>
                    <h2 className="mt-1 font-display text-lg font-semibold tracking-tight">
                      Como outra pessoa escreveria
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Não é para copiar: use para comparar as escolhas e ver o
                      que dá para aproveitar.
                    </p>
                    <p className="mt-3 whitespace-pre-wrap rounded-xl border-l-4 border-marker bg-paper p-4 text-[0.92rem] leading-relaxed">
                      {task.model}
                    </p>
                  </section>
                </div>

                <section
                  aria-label="resultado do checklist"
                  className="rounded-2xl border-2 border-line bg-surface p-4 sm:p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold tracking-tight">
                      Checklist
                    </h2>
                    <p className="font-mono text-[0.7rem] text-muted">
                      {resultMet} de {total}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {resultChecks.map((item) => (
                      <CheckItem
                        key={item.id}
                        item={item}
                        emptyMark="○"
                        pendingText="Ainda não apareceu."
                      />
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t-2 border-line bg-surface">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          {phase === "edit" ? (
            <>
              <p className="hidden text-sm text-muted sm:block">
                {canCheck
                  ? "Confira o checklist e veja o resultado."
                  : "O texto é seu: o checklist só mostra o que já entrou."}
              </p>
              <button
                type="button"
                onClick={check}
                disabled={!canCheck}
                className="btn-solid w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                Conferir escrita
              </button>
            </>
          ) : (
            <>
              <p className="hidden text-sm text-muted sm:block">
                A escrita fica salva neste aparelho.
              </p>
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row-reverse">
                {onFinish ? (
                  <button
                    type="button"
                    onClick={() =>
                      onFinish({ met: resultMet, total })
                    }
                    className="btn-solid sm:px-8"
                  >
                    Concluir a missão
                  </button>
                ) : finishHref ? (
                  <Link href={finishHref} className="btn-solid sm:px-8">
                    {finishLabel ?? "Voltar para Trabalho"}
                  </Link>
                ) : null}
                <button
                  type="button"
                  onClick={editText}
                  className="btn-outline"
                >
                  Editar o texto
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

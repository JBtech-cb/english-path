"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  PROGRESS_STORAGE_KEY,
  exportProgress,
  importProgress,
  isoDay,
  loadProgress,
  streakDays,
  type Progress,
} from "@/lib/progress";
import { countDue, upcomingReviews } from "@/lib/review";
import { InstallButton } from "@/components/pwa/install-button";

export type StepMeta = {
  key: string;
  href: string;
  label: string;
  unit: string;
  level: string;
};

const emptyProgress: Progress = {
  version: 1,
  lessons: {},
  days: [],
  reviews: {},
};

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

export function ProgressDashboard({ steps }: { steps: StepMeta[] }) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const saved = progress ?? emptyProgress;
  const done = steps.filter((step) => saved.lessons[step.key]);
  const streak = streakDays(saved.days);
  const due = countDue(saved);
  const upcoming = upcomingReviews(saved, new Date(), 5);

  const totals = done.reduce(
    (acc, step) => {
      const record = saved.lessons[step.key];
      acc.best += record.best;
      acc.total += record.total;
      return acc;
    },
    { best: 0, total: 0 },
  );
  const accuracy = totals.total > 0 ? Math.round((totals.best / totals.total) * 100) : 0;

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return {
      day: WEEKDAYS[date.getDay()],
      studied: saved.days.includes(isoDay(date)),
      today: index === 6,
    };
  });

  const recent = [...done]
    .sort((a, b) => saved.lessons[b.key].doneAt - saved.lessons[a.key].doneAt)
    .slice(0, 6);

  const maxUpcoming = Math.max(1, ...upcoming.map((item) => item.count));

  function onExport() {
    const blob = new Blob([exportProgress()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `english-path-progresso-${isoDay(new Date())}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Cópia baixada. Guarde o arquivo para restaurar em outro aparelho.");
  }

  async function onImport(file: File) {
    const merged = importProgress(await file.text());
    if (!merged) {
      setMessage("Esse arquivo não parece ser uma cópia do English Path.");
      return;
    }
    const lessons = Object.keys(merged.lessons).length;
    const days = merged.days.length;
    setProgress(merged);
    setMessage(
      `Cópia restaurada: ${lessons} ${lessons === 1 ? "lição" : "lições"} e ${days} ${
        days === 1 ? "dia estudado" : "dias estudados"
      } neste aparelho.`,
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <div className="rounded-3xl border-2 border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              sequência
            </p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
              {streak}
              <span className="text-muted">{streak === 1 ? " dia" : " dias"}</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {streak > 0 ? "estudando sem parar" : "a primeira lição começa hoje"}
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              lições fechadas
            </p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
              {done.length}
              <span className="text-muted">/{steps.length}</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              no caminho do A1
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              acertos de primeira
            </p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
              {accuracy}
              <span className="text-muted">%</span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {totals.total > 0
                ? `${totals.best} de ${totals.total} atividades`
                : "aparece depois da primeira lição"}
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              revisão de hoje
            </p>
            <p className="mt-2 font-display text-4xl font-semibold tracking-tight">
              {due}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {due > 0 ? (
                <Link href="/revisao" className="underline decoration-line underline-offset-4">
                  frases esperando
                </Link>
              ) : (
                "nada vencido por enquanto"
              )}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
          <div>
            <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
              últimos sete dias
            </p>
            <ul className="mt-3 flex gap-2">
              {week.map((item, index) => (
                <li key={index} className="text-center">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 text-sm font-semibold ${
                      item.studied
                        ? "border-leaf bg-leaf text-white"
                        : "border-line bg-paper text-muted"
                    }`}
                    aria-label={`${item.day}: ${item.studied ? "estudou" : "sem estudo"}`}
                  >
                    {item.studied ? "✓" : "·"}
                  </span>
                  <span
                    className={`mt-1 block font-mono text-[0.6rem] ${
                      item.today ? "text-ink" : "text-muted"
                    }`}
                  >
                    {item.day}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Tudo fica salvo neste navegador, sem conta. Se você usar outro
            aparelho, baixe uma cópia e restaure lá.
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <p className="label">cópia de segurança</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
            Leve o progresso com você.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            O arquivo guarda lições, dias estudados e a fila da revisão. A
            restauração junta com o que já existe aqui, sem apagar nada.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className="btn-solid px-5 py-2.5 text-[0.85rem]" onClick={onExport}>
              Baixar cópia
            </button>
            <button
              type="button"
              className="btn-outline px-5 py-2.5 text-[0.85rem]"
              onClick={() => fileInput.current?.click()}
            >
              Restaurar cópia
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (file) await onImport(file);
                event.target.value = "";
              }}
            />
          </div>

          <p className="mt-4 font-mono text-[0.65rem] leading-relaxed text-muted">
            salvo como {PROGRESS_STORAGE_KEY}
          </p>

          {message ? (
            <p className="mt-3 rounded-xl bg-leaf-soft px-4 py-3 text-sm leading-relaxed text-leaf-dark">
              {message}
            </p>
          ) : null}
        </div>

        <div className="card p-6">
          <p className="label">app no celular</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
            Abre offline, como aplicativo.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Depois da primeira visita, as lições ficam guardadas no aparelho e
            abrem sem internet — no ônibus, no metrô, no avião.
          </p>
          <div className="mt-5">
            <InstallButton />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="flex items-baseline justify-between gap-3">
            <p className="label">onde você parou</p>
            <Link href="/trilha" className="font-mono text-[0.7rem] text-muted underline underline-offset-4">
              ver a trilha
            </Link>
          </div>

          {recent.length > 0 ? (
            <ul className="mt-4 divide-y divide-line">
              {recent.map((step) => {
                const record = saved.lessons[step.key];
                const percent = record.total > 0 ? Math.round((record.best / record.total) * 100) : 0;
                return (
                  <li key={step.key} className="py-3">
                    <Link href={step.href} className="flex items-baseline justify-between gap-4">
                      <span className="min-w-0">
                        <span className="block font-mono text-[0.65rem] text-muted">
                          {step.level} · {step.unit}
                        </span>
                        <span className="mt-0.5 block text-[0.95rem] font-medium leading-snug">
                          {step.label}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[0.7rem] text-muted">
                        {percent}%
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Nenhuma lição fechada ainda.{" "}
              <Link
                href="/trilha"
                className="text-ink underline decoration-line underline-offset-4"
              >
                Comece pela primeira
              </Link>
              .
            </p>
          )}
        </div>

        <div className="card p-6">
          <p className="label">o que volta nos próximos dias</p>
          <ul className="mt-4 space-y-2.5">
            {upcoming.map((item) => (
              <li key={item.day} className="flex items-center gap-3">
                <span className="w-16 shrink-0 font-mono text-[0.7rem] text-muted">
                  {item.label}
                </span>
                <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-line">
                  <span
                    className="block h-full rounded-full bg-sun"
                    style={{ width: `${Math.round((item.count / maxUpcoming) * 100)}%` }}
                  />
                </span>
                <span className="w-8 shrink-0 text-right font-mono text-[0.7rem] text-muted">
                  {item.count}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">
            O intervalo cresce a cada acerto. Errou, a frase volta amanhã na
            frente da fila.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { badgeEarned, badges } from "@/lib/badges";
import { loadProgress, type Progress } from "@/lib/progress";

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M4 13.5 9 18.5 20 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="5"
        y="10.5"
        width="14"
        height="9"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Badges({ compact = false }: { compact?: boolean }) {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const earned = progress
    ? badges.filter((badge) => badgeEarned(badge, progress))
    : [];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="label">selos eu consigo…</p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            {progress
              ? `${earned.length} de ${badges.length} selos conquistados.`
              : "Selos eu consigo…"}
          </h2>
        </div>
        {!compact ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Cada selo é uma frase que você consegue dizer numa situação real.
            Ele abre quando a unidade fecha, quando você passa no checkpoint
            adaptativo dela ou quando você termina uma missão de trabalho.
          </p>
        ) : null}
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((badge) => {
          const isEarned = progress ? badgeEarned(badge, progress) : false;

          return (
            <li
              key={badge.id}
              className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 ${
                isEarned
                  ? "border-leaf bg-leaf-soft"
                  : "border-line bg-surface"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    isEarned
                      ? "bg-leaf text-white"
                      : "bg-line/60 text-muted"
                  }`}
                >
                  {isEarned ? <CheckIcon /> : <LockIcon />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`font-mono text-[0.65rem] uppercase tracking-wider ${
                      isEarned ? "text-leaf-dark" : "text-muted"
                    }`}
                  >
                    {badge.label}
                  </p>
                  <p
                    className={`mt-1 text-[0.95rem] font-medium leading-snug ${
                      isEarned ? "text-ink" : "text-muted"
                    }`}
                  >
                    {badge.text}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[0.65rem] text-muted">
                  {isEarned
                    ? badge.kind === "unit"
                      ? `unidade ${badge.id.split("/")[0].toUpperCase()}`
                      : badge.kind === "survival"
                        ? "sobrevivência"
                        : "trabalho"
                    : badge.kind === "unit"
                      ? "feche a unidade ou passe no checkpoint"
                      : badge.kind === "survival"
                        ? "faça o cenário"
                        : (badge.hint ?? "faça as atividades e a prática")}
                </span>
                <Link
                  href={badge.href}
                  className="font-mono text-[0.7rem] text-ink underline decoration-line underline-offset-4"
                >
                  {isEarned ? "rever" : "ir"}
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

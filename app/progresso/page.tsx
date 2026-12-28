import type { Metadata } from "next";
import Link from "next/link";
import { Badges } from "@/components/progress/badges";
import { ProgressDashboard, type StepMeta } from "@/components/progress/dashboard";
import { trail, trailTotals } from "@/lib/path";

export const metadata: Metadata = {
  title: "Seu progresso",
  description:
    "Sequência de dias, lições fechadas, acertos de primeira e a fila da revisão — salvo neste aparelho, com cópia de segurança.",
};

const steps: StepMeta[] = trail.flatMap((unit) =>
  unit.steps.map((step) => ({
    key: step.key,
    href: step.href,
    label:
      step.kind === "checkpoint"
        ? `Checkpoint da fase ${unit.level} ${String(unit.number).padStart(2, "0")}`
        : `Lição ${String(step.number).padStart(2, "0")} — ${step.title}`,
    unit: unit.title,
    level: unit.level,
  })),
);

export default function ProgressPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <nav aria-label="Progresso" className="font-mono text-[0.7rem] text-muted">
            <Link href="/trilha" className="transition-colors hover:text-ink">
              trilha
            </Link>
            <span className="px-2 text-line">/</span>
            <span className="text-ink">progresso</span>
          </nav>

          <p className="label mt-8">salvo neste aparelho</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            O que você já construiu, sem conta para criar.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Cada lição fechada, cada dia estudado e a data de volta de cada frase
            ficam guardados no navegador. O app funciona offline depois da
            primeira visita, e a cópia de segurança leva tudo para outro aparelho.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-muted">
            {trailTotals.steps} lições no caminho · {trailTotals.activities} atividades
          </p>

          <ProgressDashboard steps={steps} />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page py-14">
          <Badges />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <p className="label">como o progresso conta</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              Três números que valem mais que uma barra.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {[
              {
                title: "Sequência, com folga",
                body: "Um dia perdido não zera a sequência. O objetivo é voltar amanhã, não manter uma marca perfeita.",
              },
              {
                title: "Acertos de primeira",
                body: "Conta só a primeira tentativa de cada atividade. Refazer uma lição sobe a nota; errar não apaga o que já foi feito.",
              },
              {
                title: "Fila da revisão",
                body: "As frases voltam no dia 1, 3, 7, 16 e 35. A tela mostra quantas vencem em cada um dos próximos dias.",
              },
              {
                title: "Selos eu consigo…",
                body: "Cada unidade, cada cenário de sobrevivência e cada missão de trabalho vale um selo. Ele abre quando as lições fecham, quando você passa no checkpoint adaptativo ou quando você termina as atividades e a escrita da missão.",
              },
            ].map((item, index) => (
              <li key={item.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="font-mono text-[0.7rem] leading-6 text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[38rem] text-[0.95rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

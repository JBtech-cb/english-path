import type { Metadata } from "next";
import Link from "next/link";
import { ReviewPlan } from "@/components/review/plan";
import { ReviewSession } from "@/components/review/session";
import { REVIEW_INTERVALS } from "@/lib/review";

export const metadata: Metadata = {
  title: "Revisão de hoje",
  description:
    "A fila do dia: 10 frases que voltam no dia 1, 3, 7, 16 e 35. Errou, volta amanhã na frente.",
};

const rules = [
  {
    title: "Entra tudo o que você praticou",
    body: "Quando uma lição fecha, cada atividade dela entra na fila. Não é só a palavra: é a frase, do jeito que você teve que montar ou dizer.",
  },
  {
    title: "Acertar aumenta o intervalo",
    body: `Cada acerto sobe um degrau: ${REVIEW_INTERVALS.join(", ")} dias. No fim da escada a frase quase não aparece — e é isso que significa saber.`,
  },
  {
    title: "Errar derruba para o primeiro degrau",
    body: "O item volta para 1 dia e fica na frente da fila. Reaprender na hora em que você esqueceu custa menos que reaprender do zero depois.",
  },
  {
    title: "Dez por vez, três minutos",
    body: "A sessão usa só o que está vencido. Se a fila passar de dez, o resto fica para a próxima rodada do dia — nada de maratona.",
  },
];

export default function ReviewPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 lg:py-16">
          <div>
            <nav aria-label="Revisão" className="font-mono text-[0.7rem] text-muted">
              <Link href="/trilha" className="transition-colors hover:text-ink">
                trilha
              </Link>
              <span className="px-2 text-line">/</span>
              <span className="text-ink">revisão</span>
            </nav>

            <p className="label mt-8">fila do dia</p>
            <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
              O que você já sabia, de volta na hora certa.
            </h1>
            <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted">
              Revisar não é reler. Aqui a frase some da tela e você precisa
              produzi-la de novo — do banco de palavras, digitando ou falando. O
              sistema guarda quando cada item deve voltar, com um intervalo que
              cresce a cada acerto.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {REVIEW_INTERVALS.map((days, index) => (
                <span
                  key={days}
                  className="rounded-full bg-surface px-3.5 py-2 font-mono text-[0.7rem] text-muted ring-1 ring-line"
                >
                  {String(index + 1).padStart(2, "0")} · {days}{" "}
                  {days === 1 ? "dia" : "dias"}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="label">neste aparelho</p>
            <ReviewPlan />
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-10 lg:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="label">sessão de hoje</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
                Dez frases, uma de cada vez.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Cada resposta reagenda a própria frase. Você pode fechar no meio: o
              que já foi respondido está salvo.
            </p>
          </div>

          <div className="mt-6">
            <ReviewSession />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <p className="label">como a fila funciona</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              Quatro regras, nenhuma surpresa.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {rules.map((rule, index) => (
              <li
                key={rule.title}
                className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-[0.7rem] leading-6 text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-tight">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 max-w-[38rem] text-[0.95rem] leading-relaxed text-muted">
                    {rule.body}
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

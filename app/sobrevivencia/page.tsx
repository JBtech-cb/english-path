import type { Metadata } from "next";
import Link from "next/link";
import { SurvivalList, type ScenarioMeta } from "@/components/survival/list";
import { survivalScenarios, survivalTotals } from "@/lib/survival";

export const metadata: Metadata = {
  title: "Cenários de sobrevivência",
  description:
    "Mercado, farmácia, banco e hotel: quatro situações reais para você se virar em inglês sem travar.",
};

const scenarios: ScenarioMeta[] = survivalScenarios.map((scenario) => ({
  slug: scenario.slug,
  number: scenario.number,
  title: scenario.title,
  subtitle: scenario.subtitle,
  goal: scenario.goal,
  minutes: scenario.minutes,
  activities: scenario.activities.length,
  place: scenario.place,
  canDo: scenario.canDo,
}));

export default function SurvivalPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <nav aria-label="Sobrevivência" className="font-mono text-[0.7rem] text-muted">
            <Link href="/trilha" className="transition-colors hover:text-ink">
              trilha
            </Link>
            <span className="px-2 text-line">/</span>
            <span className="text-ink">sobrevivência</span>
          </nav>

          <p className="label mt-8">situações reais · a1</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            Quatro situações para não travar na hora.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Mercado, farmácia, banco e hotel: cada cenário é um diálogo inteiro,
            do primeiro “posso ajudar?” até a última resposta. Você ouve, monta,
            escreve e fala — e sai sabendo o que dizer naquela situação.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-muted">
            {survivalTotals.scenarios} cenários · {survivalTotals.activities}{" "}
            atividades · cada um desbloqueia um selo “eu consigo…”
          </p>

          <div className="mt-9">
            <SurvivalList scenarios={scenarios} />
          </div>
        </div>
      </section>

      <section>
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <p className="label">como o cenário funciona</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              A situação inteira, em doze passos.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {[
              {
                title: "Você ouve a outra pessoa",
                body: "Cada cenário abre com quem atende: Can I help you? How can I help you? Welcome! A resposta é sua, em inglês.",
              },
              {
                title: "Monta, escreve, transforma e fala",
                body: "As mesmas atividades das lições, na ordem de uma conversa: escolher, montar, completar, ouvir, falar e ordenar o diálogo inteiro.",
              },
              {
                title: "Fecha com um selo",
                body: "Ao terminar as doze atividades, o selo “Eu consigo…” daquele cenário aparece no seu progresso — e a situação fica marcada como feita.",
              },
            ].map((item, index) => (
              <li
                key={item.title}
                className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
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

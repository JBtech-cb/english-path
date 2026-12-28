import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckpointList,
  type CheckpointUnitMeta,
} from "@/components/checkpoint/list";
import { ADAPTIVE_PASS_RATIO, adaptiveKey, badges } from "@/lib/badges";
import { publishedUnits } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "Checkpoint adaptativo",
  description:
    "Um checkpoint que muda com você: duas perguntas por lição e reforço na hora para cada erro. Passar desbloqueia o selo “Eu consigo…” da unidade.",
};

const units: CheckpointUnitMeta[] = publishedUnits.map((unit) => {
  const level = unit.level.toLowerCase();
  const badge = badges.find((item) => item.id === `${level}/${unit.slug}`);

  return {
    level: unit.level,
    slug: unit.slug,
    number: unit.number,
    title: unit.title,
    goal: unit.goal,
    badgeText: badge?.text ?? unit.goal,
    lessons: unit.lessons.length,
    keys: unit.lessons.map(
      (lesson) =>
        `${unit.level.toLowerCase()}/${unit.slug}/${lesson.slug}`,
    ),
    adaptiveKey: adaptiveKey(unit.level, unit.slug),
  };
});

export default function CheckpointPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <nav aria-label="Checkpoint" className="font-mono text-[0.7rem] text-muted">
            <Link href="/trilha" className="transition-colors hover:text-ink">
              trilha
            </Link>
            <span className="px-2 text-line">/</span>
            <span className="text-ink">checkpoint adaptativo</span>
          </nav>

          <p className="label mt-8">a1 e a2 · um por unidade</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            Um checkpoint que muda com você.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Oito perguntas de base, duas de cada lição da unidade. Cada erro traz
            até dois reforços da mesma lição, na hora — e a sessão não passa de
            catorze itens. Acertar {Math.round(ADAPTIVE_PASS_RATIO * 100)}% ou
            mais das perguntas de base desbloqueia o selo “Eu consigo…” da
            unidade, mesmo antes de fechar todas as lições.
          </p>

          <div className="mt-9">
            <CheckpointList units={units} />
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted">
            Quer ver todos os selos?{" "}
            <Link
              href="/progresso"
              className="text-ink underline decoration-line underline-offset-4"
            >
              Abra o seu progresso
            </Link>
            .
          </p>
        </div>
      </section>

      <section>
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <p className="label">como a adaptação funciona</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              Três regras, nenhuma surpresa.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {[
              {
                title: "A base é sempre a mesma",
                body: "Duas atividades de cada lição, incluindo o checkpoint da unidade. É essa base que mede o que você já sabe de primeira.",
              },
              {
                title: "Errou, entra reforço",
                body: "A explicação aparece na hora e uma atividade extra da mesma lição entra logo depois, de preferência do mesmo tipo. Até dois reforços por erro.",
              },
              {
                title: "Acertou, segue em frente",
                body: "Sem reforço, sem repetição. Quanto mais você acerta de primeira, mais curto o checkpoint fica — e o resultado vale para o selo da unidade.",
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

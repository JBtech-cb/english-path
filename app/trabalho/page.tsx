import type { Metadata } from "next";
import Link from "next/link";
import { WorkList, type WorkMissionMeta } from "@/components/work/list";
import { workMissions, workTotals } from "@/lib/work";

export const metadata: Metadata = {
  title: "Trabalho em inglês",
  description:
    "Cinco missões de trabalho: se apresentar, conversa curta, e-mail curto, daily stand-up e reunião — com escrita guiada, áudios de reunião e prática de fala no microfone.",
};

const missions: WorkMissionMeta[] = workMissions.map((mission) => ({
  slug: mission.slug,
  number: mission.number,
  part: mission.part ?? 1,
  title: mission.title,
  subtitle: mission.subtitle,
  minutes: mission.minutes,
  activities: mission.activities.length,
  place: mission.place,
  canDo: mission.canDo,
  hasWriting: Boolean(mission.writing),
  checklist: mission.writing?.checklist.length ?? 0,
  meetingAudio: mission.activities.filter(
    (activity) => activity.kind === "meeting",
  ).length,
  speaking: mission.activities.filter(
    (activity) => activity.kind === "speak",
  ).length,
}));

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <nav aria-label="Trabalho" className="font-mono text-[0.7rem] text-muted">
            <Link href="/trilha" className="transition-colors hover:text-ink">
              trilha
            </Link>
            <span className="px-2 text-line">/</span>
            <span className="text-ink">trabalho</span>
          </nav>

          <p className="label mt-8">trabalho 1 e 2 · cinco missões</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            Do primeiro oi ao stand-up: inglês de trabalho de verdade.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Duas partes, cinco situações que aparecem em qualquer escritório. No
            Trabalho 1 você se apresenta, puxa uma conversa curta na copa e pede
            algo por e-mail. No Trabalho 2 você entra no daily stand-up e
            participa de uma reunião: escuta trechos de reunião de verdade,
            responde o que ouviu e treina as suas falas no microfone.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-muted">
            {workTotals.missions} missões · {workTotals.activities} atividades ·{" "}
            {workTotals.meetingAudio} áudios de reunião · {workTotals.speaking}{" "}
            falas no microfone · cada missão desbloqueia um selo “eu consigo…”
          </p>

          <div className="mt-9">
            <WorkList missions={missions} />
          </div>
        </div>
      </section>

      <section>
        <div className="container-page grid gap-10 py-14 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <div>
            <p className="label">como a missão funciona</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              Prática curta, do escritório à reunião.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {[
              {
                title: "Doze atividades em cada missão",
                body: "Escolher, montar, completar, ouvir, falar, transformar, ordenar e responder perguntas sobre um trecho de reunião. O que você errar volta na revisão espaçada como qualquer outra lição.",
              },
              {
                title: "Áudios de reunião com várias pessoas",
                body: "No Trabalho 2, cada atividade de escuta toca um trecho de reunião fala por fala, com um tom de voz diferente para cada pessoa. Dá para ouvir quantas vezes precisar e ver o que foi dito depois de responder — ou antes, se o seu navegador não falar em voz alta.",
              },
              {
                title: "Fala no microfone, com a frase inteira",
                body: "As atividades de fala pedem a frase no microfone e marcam palavra por palavra o que o navegador entendeu. Se o navegador não transcreve, aparece um campo para digitar o que você falou. No fim da missão, o treino de pronúncia volta às frases principais.",
              },
              {
                title: "Escrita guiada nas missões de texto",
                body: "No Trabalho 1, a apresentação, a conversa e o e-mail terminam com escrita guiada: banco de frases, checklist que o app confere no seu texto e um exemplo para comparar. As missões de escuta e fala não pedem escrita — o foco é ouvir e falar.",
              },
              {
                title: "Progresso e selos no mesmo lugar",
                body: "Atividades feitas, texto conferido e falas salvas entram no progresso do aparelho. Cada missão tem o seu selo “eu consigo…”, e as atividades aparecem na fila da revisão espaçada.",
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

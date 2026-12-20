import type { Metadata } from "next";
import Link from "next/link";
import { WorkList, type WorkMissionMeta } from "@/components/work/list";
import { workMissions, workTotals } from "@/lib/work";

export const metadata: Metadata = {
  title: "Trabalho em inglês",
  description:
    "Três missões de trabalho: se apresentar, manter uma conversa curta e escrever um e-mail curto — com escrita guiada por checklist e banco de frases.",
};

const missions: WorkMissionMeta[] = workMissions.map((mission) => ({
  slug: mission.slug,
  number: mission.number,
  title: mission.title,
  subtitle: mission.subtitle,
  minutes: mission.minutes,
  activities: mission.activities.length,
  place: mission.place,
  canDo: mission.canDo,
  checklist: mission.writing.checklist.length,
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

          <p className="label mt-8">trabalho 1 · três missões</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            Se apresentar, conversar e escrever como no trabalho real.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            Três situações que aparecem em qualquer escritório: dizer quem você
            é, puxar uma conversa curta na copa e pedir algo por e-mail sem
            parecer grosso. Cada missão tem atividades curtas e termina com uma
            escrita guiada — checklist e banco de frases na mesma tela.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] text-muted">
            {workTotals.missions} missões · {workTotals.activities} atividades ·{" "}
            {workTotals.checklist} itens de checklist nas escritas · cada missão
            desbloqueia um selo “eu consigo…”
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
              Prática curta, escrita de verdade.
            </h2>
          </div>

          <ol className="rows border-b border-line">
            {[
              {
                title: "Doze atividades, do jeito que você já conhece",
                body: "Escolher, montar, completar, ouvir, falar, transformar e ordenar o diálogo. O que você errar volta na revisão espaçada como qualquer outra lição.",
              },
              {
                title: "Escrita com checklist que se marca sozinho",
                body: "Na apresentação, na conversa e no e-mail, o app procura no seu texto o que cada item pede: nome, cargo, pedido, prazo, despedida. O checklist mostra o que já entrou e dá uma dica do que ainda falta, sem exigir uma resposta única.",
              },
              {
                title: "Banco de frases que entra no texto",
                body: "As frases ficam separadas por etapa (abrir, pedir, reagir, encerrar). Toque em “usar” e a frase entra no lugar do cursor — troque os “…” pelos seus dados. Dá para ouvir cada frase antes.",
              },
              {
                title: "Texto e resultado salvos no aparelho",
                body: "O rascunho é salvo enquanto você escreve. Ao conferir, o texto e o checklist ficam guardados: dá para editar, conferir de novo e ver um exemplo parecido. Atividades feitas e escrita conferida desbloqueiam o selo da missão.",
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

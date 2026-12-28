import Link from "next/link";
import { Trail } from "@/components/path/trail";
import { trail, trailTotals } from "@/lib/path";

export const metadata = {
  title: "Trilha",
  description:
    "O caminho do A1 e do A2, fase por fase: lições curtas em ordem de frequência, com o que você erra voltando na revisão.",
};

const method = [
  {
    title: "Você tenta antes de saber a regra",
    body: "Cada nó começa por uma situação com sentido e um banco de palavras. A explicação sai depois do erro, em duas linhas, quando ela resolve algo. Construir o padrão fixa mais que ler a tabela.",
  },
  {
    title: "Recuperar, não reler",
    body: "Toda atividade pede que você produza a frase: montar, completar, escrever. Reler dá a sensação de saber; lembrar de cabeça é o que muda o que você consegue falar na hora.",
  },
  {
    title: "A mesma palavra volta cinco vezes",
    body: "No dia 1, 3, 7, 16 e 35. O intervalo cresce junto com o esquecimento, e o que você errou volta antes. É por isso que a lição é curta: o trabalho é espaçado de propósito.",
  },
  {
    title: "Uma habilidade por vez",
    body: "Ler, ouvir, escrever e falar têm metas separadas. Assim você sabe qual está travando, em vez de achar que “inglês é difícil” quando o problema é só escuta.",
  },
  {
    title: "Ordem por frequência, não por gramática",
    body: "Primeiro o que aparece em qualquer conversa — to be, presente, perguntas — e só depois o detalhe. Nada de decorar lista de verbos irregulares no primeiro dia.",
  },
];

export default function TrailPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <nav aria-label="Trilha" className="font-mono text-[0.7rem] text-muted">
            <Link href="/curriculo" className="transition-colors hover:text-ink">
              currículo
            </Link>
            <span className="px-2 text-line">/</span>
            <span className="text-ink">trilha</span>
          </nav>

          <p className="label mt-8">a1 e a2 · {trailTotals.units} fases escritas</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tighter sm:text-5xl">
            Sua trilha, uma lição por vez.
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-muted">
            {trailTotals.steps} lições, {trailTotals.activities} atividades. O
            caminho abre em ordem: a lição seguinte só destrava quando a anterior
            fecha. Pode refazer uma lição concluída para subir a nota — o que já
            foi feito não se perde.
          </p>

          <Trail units={trail} />
        </div>
      </section>

      <section>
        <div className="container-page grid gap-12 py-16 lg:grid-cols-[20rem_1fr] lg:gap-20 lg:py-24">
          <div>
            <p className="label">por que nesta ordem</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-tighter sm:text-4xl">
              O método por trás dos nós.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A trilha não é enfeite: cada escolha da ordem existe para você
              conseguir falar antes de conseguir explicar.
            </p>
          </div>

          <ol className="rows border-b border-line">
            {method.map((item, index) => (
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

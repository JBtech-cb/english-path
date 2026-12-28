import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdaptiveCheckpoint } from "@/components/checkpoint/adaptive";
import { buildAdaptivePlan } from "@/lib/adaptive";
import { badges } from "@/lib/badges";
import { getUnit } from "@/lib/curriculum";

type Params = { params: Promise<{ slug: string[] }> };

/**
 * Aceita o endereço antigo do A1 (`/checkpoint/unidade-1`) e o endereço com
 * nível (`/checkpoint/a2/unidade-1`), para o A2 não colidir com o A1.
 */
function parseSlug(slug: string[]) {
  if (slug.length === 1) return { level: "a1", unitSlug: slug[0] };
  if (slug.length === 2) return { level: slug[0], unitSlug: slug[1] };
  return null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return {};

  const unit = getUnit(parsed.level, parsed.unitSlug);
  if (!unit) return {};

  return {
    title: `Checkpoint adaptativo · ${unit.title}`,
    description: `Checkpoint adaptativo da unidade ${unit.number} do ${unit.level}: ${unit.goal}`,
  };
}

export default async function AdaptiveCheckpointPage({ params }: Params) {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();

  const unit = getUnit(parsed.level, parsed.unitSlug);
  if (!unit) notFound();

  const plan = buildAdaptivePlan(unit);
  const badge = badges.find(
    (item) => item.id === `${unit.level.toLowerCase()}/${unit.slug}`,
  );

  return (
    <div className="h-[calc(100dvh-4rem)] overflow-hidden">
      <AdaptiveCheckpoint
        plan={plan}
        badgeText={badge?.text ?? unit.goal}
        unitHref="/checkpoint"
      />
    </div>
  );
}

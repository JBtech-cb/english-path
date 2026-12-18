import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdaptiveCheckpoint } from "@/components/checkpoint/adaptive";
import { buildAdaptivePlan } from "@/lib/adaptive";
import { badges } from "@/lib/badges";
import { getUnit } from "@/lib/curriculum";

type Params = { params: Promise<{ unit: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { unit: unitSlug } = await params;
  const unit = getUnit("a1", unitSlug);

  if (!unit) return {};

  return {
    title: `Checkpoint adaptativo · ${unit.title}`,
    description: `Checkpoint adaptativo da unidade ${unit.number} do A1: ${unit.goal}`,
  };
}

export default async function AdaptiveCheckpointPage({ params }: Params) {
  const { unit: unitSlug } = await params;
  const unit = getUnit("a1", unitSlug);

  if (!unit) notFound();

  const plan = buildAdaptivePlan(unit);
  const badge = badges.find((item) => item.id === `a1/${unit.slug}`);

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

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/player";
import { getScenario, scenarioNeighbours } from "@/lib/survival";

type Params = { params: Promise<{ scenario: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { scenario: slug } = await params;
  const scenario = getScenario(slug);

  if (!scenario) return {};

  return {
    title: `${scenario.title} · Sobrevivência`,
    description: scenario.subtitle,
  };
}

export default async function ScenarioPage({ params }: Params) {
  const { scenario: slug } = await params;
  const scenario = getScenario(slug);

  if (!scenario) notFound();

  const { next } = scenarioNeighbours(scenario);

  return (
    <div className="h-[calc(100dvh-4rem)] overflow-hidden">
      <LessonPlayer
        lesson={scenario}
        level="sobrevivencia"
        unitSlug="cenarios"
        unitHref="/sobrevivencia"
        trailHref="/sobrevivencia"
        nextHref={next ? `/sobrevivencia/${next.slug}` : undefined}
        nextTitle={next?.title}
        modeLabel="cenário de sobrevivência"
      />
    </div>
  );
}

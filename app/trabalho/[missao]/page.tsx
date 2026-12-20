import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/player";
import { getWorkMission, workNeighbours, workWritingKey } from "@/lib/work";

type Params = { params: Promise<{ missao: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { missao: slug } = await params;
  const mission = getWorkMission(slug);

  if (!mission) return {};

  return {
    title: `${mission.title} · Trabalho`,
    description: mission.subtitle,
  };
}

export default async function WorkMissionPage({ params }: Params) {
  const { missao: slug } = await params;
  const mission = getWorkMission(slug);

  if (!mission) notFound();

  const { next } = workNeighbours(mission);

  return (
    <div className="h-[calc(100dvh-4rem)] overflow-hidden">
      <LessonPlayer
        lesson={mission}
        level="trabalho"
        unitSlug="trabalho"
        unitHref="/trabalho"
        trailHref="/trabalho"
        nextHref={next ? `/trabalho/${next.slug}` : undefined}
        nextTitle={next?.title}
        modeLabel="missão de trabalho"
        doneLabel="missão de trabalho concluída"
        writing={mission.writing}
        writingKey={workWritingKey(mission.slug)}
        backLabel="Voltar para Trabalho"
      />
    </div>
  );
}

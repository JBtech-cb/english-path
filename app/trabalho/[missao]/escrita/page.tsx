import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WritingStudio } from "@/components/work/writing-studio";
import { getWorkMission, workNeighbours, workWritingKey } from "@/lib/work";

type Params = { params: Promise<{ missao: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { missao: slug } = await params;
  const mission = getWorkMission(slug);

  if (!mission || !mission.writing) return {};

  return {
    title: `Escrita · ${mission.title} · Trabalho`,
    description: mission.writing.situation,
  };
}

export default async function WorkWritingPage({ params }: Params) {
  const { missao: slug } = await params;
  const mission = getWorkMission(slug);

  if (!mission || !mission.writing) notFound();

  const writing = mission.writing;
  const { next } = workNeighbours(mission);

  return (
    <div className="h-[calc(100dvh-4rem)] overflow-hidden">
      <WritingStudio
        task={writing}
        storageKey={workWritingKey(mission.slug)}
        exitHref="/trabalho"
        modeLabel="missão de trabalho"
        finishHref={next ? `/trabalho/${next.slug}` : "/trabalho"}
        finishLabel={
          next ? `Próxima missão: ${next.title}` : "Voltar para Trabalho"
        }
      />
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson/player";
import { getLesson, getUnit, lessonNeighbours } from "@/lib/curriculum";

type Params = {
  params: Promise<{ level: string; unit: string; lesson: string }>;
};

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  const { level, unit: unitSlug, lesson: lessonSlug } = await params;
  const unit = getUnit(level, unitSlug);
  const lesson = unit ? getLesson(unit, lessonSlug) : undefined;

  if (!unit || !lesson) return {};

  return {
    title: `${lesson.title} · ${unit.title}`,
    description: lesson.subtitle,
  };
}

export default async function LessonPage({ params }: Params) {
  const { level: levelSlug, unit: unitSlug, lesson: lessonSlug } = await params;
  const unit = getUnit(levelSlug, unitSlug);
  const lesson = unit ? getLesson(unit, lessonSlug) : undefined;

  if (!unit || !lesson) notFound();

  const { next } = lessonNeighbours(unit, lesson);
  const basePath = `/curriculo/${unit.level.toLowerCase()}/${unit.slug}`;

  return (
    <div className="h-[calc(100dvh-4rem)] overflow-hidden">
      <LessonPlayer
        lesson={lesson}
        level={unit.level}
        unitSlug={unit.slug}
        unitHref={basePath}
        trailHref="/trilha"
        nextHref={next ? `${basePath}/${next.slug}` : undefined}
        nextTitle={next?.title}
      />
    </div>
  );
}

import type { Lesson } from "@/lib/curriculum/types";
import { SpeakButton } from "./speak-button";

export function LessonNotebook({ lesson }: { lesson: Lesson }) {
  const sections = lesson.notebook ?? [];

  return (
    <div className="space-y-7">
      {sections.map((section, index) => (
        <section key={section.heading}>
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[0.7rem] text-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight">
              {section.heading}
            </h3>
          </div>

          <div className="mt-2 space-y-2.5 sm:pl-8">
            {section.body.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[0.95rem] leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {section.table ? (
            <div className="mt-3 overflow-x-auto sm:pl-8">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-line">
                    {section.table.columns.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="pb-2 pr-5 font-mono text-[0.65rem] font-normal uppercase tracking-wide text-muted last:pr-0"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rowIndex) => (
                    <tr
                      key={`${section.heading}-${rowIndex}`}
                      className="border-b border-line last:border-b-0"
                    >
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${cell}-${cellIndex}`}
                          className={
                            cellIndex === 0
                              ? "py-2 pr-5 font-mono text-[0.8rem] text-ink last:pr-0"
                              : "py-2 pr-5 text-muted last:pr-0"
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {section.examples ? (
            <ul className="mt-3 space-y-2.5 sm:pl-8">
              {section.examples.map((example) => (
                <li
                  key={example.en}
                  className="flex items-start justify-between gap-2 rounded-xl border-l-4 border-marker bg-surface py-2 pl-3.5 pr-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-[0.95rem] leading-snug">{example.en}</p>
                    <p className="mt-0.5 text-sm text-muted">{example.pt}</p>
                  </div>
                  <SpeakButton text={example.en} />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export function LessonWords({ lesson }: { lesson: Lesson }) {
  if (lesson.newWords.length === 0) return null;

  return (
    <div>
      <p className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">
        palavras desta lição
      </p>
      <ul className="mt-3 divide-y divide-line">
        {lesson.newWords.map((item) => (
          <li
            key={item.term}
            className="flex items-center justify-between gap-3 py-2"
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="font-mono text-[0.85rem]">{item.term}</span>
              <SpeakButton
                text={item.term}
                label={`ouvir ${item.term}`}
                className="h-8 w-8"
              />
            </span>
            <span className="text-right text-sm text-muted">
              {item.translation}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

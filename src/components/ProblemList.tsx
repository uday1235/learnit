"use client";
import { useState } from "react";

type P = { id: number; order: number; question: string; answer: string };

export default function ProblemList({ problems }: { problems: P[] }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [allOpen, setAllOpen] = useState(false);

  const toggle = (id: number) => setOpen((o) => ({ ...o, [id]: !o[id] }));
  const revealAll = () => {
    const next = !allOpen;
    setAllOpen(next);
    setOpen(Object.fromEntries(problems.map((p) => [p.id, next])));
  };

  if (!problems.length) return null;

  return (
    <section className="mt-10">
      <div className="mb-4 flex items-center justify-between border-b border-[#e3e6ea] pb-2">
        <h3 className="font-serif text-xl font-bold text-navy">
          Practice Problems
          <span className="ml-2 text-sm font-normal text-[#6b727c]">({problems.length})</span>
        </h3>
        <button
          onClick={revealAll}
          className="rounded-md border border-gold px-3 py-1 text-xs font-semibold text-gold hover:bg-cream"
        >
          {allOpen ? "Hide all answers" : "Reveal all answers"}
        </button>
      </div>
      <ol className="space-y-3">
        {problems.map((p, i) => (
          <li key={p.id} className="rounded-lg border border-[#e3e6ea] bg-white p-4">
            <div className="flex gap-3">
              <span className="select-none text-xs font-bold text-gold">Q{i + 1}</span>
              <div className="flex-1">
                <div
                  className="content !text-[1rem]"
                  dangerouslySetInnerHTML={{ __html: p.question }}
                />
                {open[p.id] ? (
                  <div
                    className="content mt-2 border-t border-dashed border-[#e3e6ea] pt-2 !text-[0.97rem] text-[#33414f]"
                    dangerouslySetInnerHTML={{ __html: "<b style='color:#b0852a'>Ans.</b> " + p.answer }}
                  />
                ) : (
                  <button
                    onClick={() => toggle(p.id)}
                    className="mt-2 text-xs font-semibold text-steel hover:underline"
                  >
                    Show answer
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type U = { slug: string; label: string; title: string; eyebrow: string; group: string };
const GROUPS = ["Class 11", "Class 12", "Reference"];

export default function UnitBrowser({ units }: { units: U[] }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return units;
    return units.filter(
      (u) =>
        u.title.toLowerCase().includes(t) ||
        u.eyebrow.toLowerCase().includes(t) ||
        u.label.toLowerCase().includes(t)
    );
  }, [q, units]);

  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search units, topics… (e.g. optics, capacitor, Carnot)"
        className="mb-8 w-full rounded-lg border border-[#e3e6ea] bg-white px-4 py-3 text-sm outline-none focus:border-gold"
      />
      {GROUPS.map((g) => {
        const items = filtered.filter((u) => u.group === g);
        if (!items.length) return null;
        return (
          <section key={g} className="mb-10">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">{g}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((u) => (
                <Link
                  key={u.slug}
                  href={`/n/${u.slug}`}
                  className="group rounded-xl border border-[#e3e6ea] bg-white p-5 transition hover:border-gold hover:shadow-md"
                >
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    {u.label}
                  </div>
                  <div className="font-serif text-lg font-bold leading-snug text-navy group-hover:text-steel">
                    {u.title}
                  </div>
                  <div className="mt-1 text-xs text-[#6b727c]">{u.eyebrow}</div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      {!filtered.length && (
        <p className="text-sm text-[#6b727c]">No units match “{q}”.</p>
      )}
    </div>
  );
}

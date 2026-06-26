import Link from "next/link";
import { notFound } from "next/navigation";
import { getUnitBySlug, getAllUnits } from "@/lib/data";
import ProblemList from "@/components/ProblemList";

export const revalidate = 3600;

export default async function UnitPage({ params }: { params: { slug: string } }) {
  const [unit, all] = await Promise.all([getUnitBySlug(params.slug), getAllUnits()]);
  if (!unit) notFound();

  const idx = all.findIndex((u) => u.slug === unit.slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;
  const groups = ["Class 11", "Class 12", "Reference"];

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      {/* sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[80vh] overflow-y-auto pr-2 text-sm">
          {groups.map((g) => {
            const items = all.filter((u) => u.group === g);
            if (!items.length) return null;
            return (
              <div key={g} className="mb-5">
                <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  {g}
                </div>
                <ul className="space-y-1">
                  {items.map((u) => (
                    <li key={u.slug}>
                      <Link
                        href={`/n/${u.slug}`}
                        className={`block rounded px-2 py-1 ${
                          u.slug === unit.slug
                            ? "bg-navy font-semibold text-white"
                            : "text-[#33414f] hover:bg-[#f4f5f7]"
                        }`}
                      >
                        {u.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </aside>

      {/* main */}
      <article className="min-w-0">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{unit.label}</div>
        <h1 className="mt-1 font-serif text-3xl font-bold text-navy">{unit.title}</h1>
        <div className="mt-1 border-b-2 border-goldline pb-3 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
          {unit.eyebrow}
        </div>

        <div
          className="content mt-5"
          dangerouslySetInnerHTML={{ __html: unit.contentHtml }}
        />

        <ProblemList problems={unit.problems} />

        <nav className="mt-12 flex justify-between gap-4 border-t border-[#e3e6ea] pt-5 text-sm">
          {prev ? (
            <Link href={`/n/${prev.slug}`} className="text-steel hover:underline">
              ← {prev.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/n/${next.slug}`} className="text-right text-steel hover:underline">
              {next.title} →
            </Link>
          ) : <span />}
        </nav>
      </article>
    </div>
  );
}

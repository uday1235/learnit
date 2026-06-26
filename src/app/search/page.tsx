import Link from "next/link";
import { searchAll } from "@/lib/data";
import SearchBox from "@/components/SearchBox";
import Highlight from "@/components/Highlight";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const q = (searchParams.q ?? "").trim();
  const { units, problems } = await searchAll(q);
  const has = q.length >= 2;
  const total = units.length + problems.length;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-1 font-serif text-3xl font-bold text-navy">Search</h1>
      <p className="mb-5 text-sm text-[#6b727c]">
        Across every unit, concept and practice problem.
      </p>
      <SearchBox initialQ={q} />

      {!has && (
        <p className="mt-8 text-sm text-[#6b727c]">
          Type at least two characters — try “capacitor”, “Carnot”, “de Broglie”, “Doppler”.
        </p>
      )}

      {has && (
        <p className="mt-6 text-xs uppercase tracking-[0.14em] text-gold">
          {total} result{total === 1 ? "" : "s"} for “{q}”
        </p>
      )}

      {has && units.length > 0 && (
        <section className="mt-4">
          <h2 className="mb-3 text-sm font-bold text-navy">Units &amp; topics</h2>
          <div className="space-y-2">
            {units.map((u) => (
              <Link
                key={u.slug}
                href={`/n/${u.slug}`}
                className="block rounded-lg border border-[#e3e6ea] bg-white p-4 hover:border-gold"
              >
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                  {u.group}
                </div>
                <div className="font-serif text-lg font-bold text-navy">
                  <Highlight text={u.title} term={q} />
                </div>
                <div className="text-xs text-[#6b727c]">
                  <Highlight text={u.eyebrow} term={q} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {has && problems.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-sm font-bold text-navy">
            Practice problems ({problems.length})
          </h2>
          <ol className="space-y-3">
            {problems.map((p) => (
              <li key={p.id} className="rounded-lg border border-[#e3e6ea] bg-white p-4">
                <div
                  className="content !text-[1rem]"
                  dangerouslySetInnerHTML={{ __html: p.question }}
                />
                <details className="mt-2">
                  <summary className="cursor-pointer text-xs font-semibold text-steel">
                    Show answer
                  </summary>
                  <div
                    className="content mt-2 !text-[0.97rem] text-[#33414f]"
                    dangerouslySetInnerHTML={{
                      __html: "<b style='color:#b0852a'>Ans.</b> " + p.answer,
                    }}
                  />
                </details>
                <Link
                  href={`/n/${p.unit.slug}`}
                  className="mt-2 inline-block text-[11px] text-[#6b727c] hover:text-steel"
                >
                  from <span className="font-semibold">{p.unit.title}</span> →
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {has && total === 0 && (
        <p className="mt-8 text-sm text-[#6b727c]">No matches for “{q}”.</p>
      )}
    </div>
  );
}

import { getAllUnits } from "@/lib/data";
import UnitBrowser from "@/components/UnitBrowser";

export const revalidate = 3600;

export default async function HomePage() {
  const units = await getAllUnits();
  return (
    <div>
      <section className="mb-10 rounded-2xl bg-[#14213d] px-6 py-10 text-white sm:px-10">
        <div className="text-xs font-bold uppercase tracking-[0.3em] text-[#d9bf7e]">
          NEET UG · Concept Compendium
        </div>
        <h1 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
          Physics, the whole syllabus
          <span className="block font-normal text-slate-300">
            concepts · formulas · figures · 190+ problems
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-300">
          Every unit of the NEET-UG Physics syllabus — distilled to core concepts, the formulas
          that get tested, worked examples and a self-test problem bank. Class 11 mechanics through
          Class 12 modern physics.
        </p>
      </section>
      <UnitBrowser units={units} />
    </div>
  );
}

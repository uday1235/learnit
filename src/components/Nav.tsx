import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#33446b] bg-[#14213d] text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-bold tracking-tight">NEET Physics</span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#d9bf7e]">
            Compendium
          </span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/" className="text-slate-200 hover:text-white">Units</Link>
          <Link href="/search" className="text-slate-200 hover:text-white">Search</Link>
          <Link href="/n/master-formula-sheet" className="text-slate-200 hover:text-white">
            Formula Sheet
          </Link>
          <Link href="/n/weightage-smart-strategy" className="text-slate-200 hover:text-white">
            Strategy
          </Link>
        </nav>
      </div>
      <div className="h-1 w-full bg-gold" />
    </header>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBox({ initialQ }: { initialQ: string }) {
  const [q, setQ] = useState(initialQ);
  const router = useRouter();
  const t = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      const url = q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search";
      router.replace(url, { scroll: false });
    }, 300);
    return () => clearTimeout(t.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return (
    <input
      autoFocus
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search everything — concepts, formulas, problems…"
      className="w-full rounded-lg border border-[#e3e6ea] bg-white px-4 py-3 text-sm outline-none focus:border-gold"
    />
  );
}

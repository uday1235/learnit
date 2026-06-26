import Link from "next/link";
export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-serif text-3xl font-bold text-navy">Page not found</h1>
      <p className="mt-2 text-[#6b727c]">That unit doesn’t exist.</p>
      <Link href="/" className="mt-4 inline-block text-steel hover:underline">← Back to all units</Link>
    </div>
  );
}

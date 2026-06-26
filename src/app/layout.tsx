import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "NEET Physics Concept Compendium",
  description:
    "The full NEET-UG Physics syllabus — concepts, formulas, figures and 190+ practice problems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="border-t border-[#e3e6ea] py-8 text-center text-xs text-[#6b727c]">
          NEET Physics — Concept Compendium · Built with Next.js, Prisma & Postgres
        </footer>
      </body>
    </html>
  );
}

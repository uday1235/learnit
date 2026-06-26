import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

type Rec = {
  slug: string; label: string; title: string; eyebrow: string;
  group: string; order: number; contentHtml: string;
  problems: { question: string; answer: string }[];
};

async function main() {
  const file = join(process.cwd(), "data", "units.json");
  const records: Rec[] = JSON.parse(readFileSync(file, "utf-8"));

  console.log(`Seeding ${records.length} sections…`);
  // wipe (Problem cascades on Unit delete)
  await prisma.problem.deleteMany();
  await prisma.unit.deleteMany();

  for (const r of records) {
    await prisma.unit.create({
      data: {
        slug: r.slug, label: r.label, title: r.title, eyebrow: r.eyebrow,
        group: r.group, order: r.order, contentHtml: r.contentHtml,
        problems: {
          create: r.problems.map((p, i) => ({
            order: i + 1, question: p.question, answer: p.answer,
          })),
        },
      },
    });
  }
  const units = await prisma.unit.count();
  const probs = await prisma.problem.count();
  console.log(`Done. ${units} units, ${probs} problems.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

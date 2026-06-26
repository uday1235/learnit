import { prisma } from "./prisma";

export const GROUP_ORDER = ["Class 11", "Class 12", "Reference"];

export async function getAllUnits() {
  return prisma.unit.findMany({
    orderBy: { order: "asc" },
    select: { slug: true, label: true, title: true, eyebrow: true, group: true, order: true },
  });
}

export async function getUnitBySlug(slug: string) {
  return prisma.unit.findUnique({
    where: { slug },
    include: { problems: { orderBy: { order: "asc" } } },
  });
}

export async function getAllSlugs() {
  const u = await prisma.unit.findMany({ select: { slug: true } });
  return u.map((x) => x.slug);
}

export async function searchAll(q: string) {
  const term = q.trim();
  if (term.length < 2) return { units: [], problems: [] };
  const [units, problems] = await Promise.all([
    prisma.unit.findMany({
      where: {
        OR: [
          { title: { contains: term, mode: "insensitive" } },
          { eyebrow: { contains: term, mode: "insensitive" } },
          { contentHtml: { contains: term, mode: "insensitive" } },
        ],
      },
      select: { slug: true, label: true, title: true, eyebrow: true, group: true },
      orderBy: { order: "asc" },
    }),
    prisma.problem.findMany({
      where: {
        OR: [
          { question: { contains: term, mode: "insensitive" } },
          { answer: { contains: term, mode: "insensitive" } },
        ],
      },
      select: {
        id: true,
        question: true,
        answer: true,
        unit: { select: { slug: true, title: true } },
      },
      take: 60,
      orderBy: { id: "asc" },
    }),
  ]);
  return { units, problems };
}

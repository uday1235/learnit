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

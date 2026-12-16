import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { courseResourcePacks } from "./course-resource-packs.js";

const prisma = new PrismaClient();

async function main() {
  let created = 0;
  let updated = 0;
  let skipped = 0;
  for (const pack of courseResourcePacks) {
    const course = await prisma.course.findUnique({ where: { slug: pack.courseSlug }, select: { id: true, published: true } });
    if (!course || !course.published) { skipped += pack.resources.length; continue; }
    for (const item of pack.resources) {
      const existing = await prisma.courseResource.findFirst({ where: { courseId: course.id, url: item.url } });
      const data = { title: item.title, description: item.description, url: item.url, kind: item.kind, access: item.access, note: item.note, published: true };
      if (existing) { await prisma.courseResource.update({ where: { id: existing.id }, data }); updated += 1; }
      else { await prisma.courseResource.create({ data: { ...data, courseId: course.id } }); created += 1; }
    }
  }
  console.log(JSON.stringify({ coursePacks: courseResourcePacks.length, created, updated, skipped }));
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => { await prisma.$disconnect(); });

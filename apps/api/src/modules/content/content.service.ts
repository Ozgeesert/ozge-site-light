import { prisma } from '../../prisma';

export async function getSiteContent() {
  const [profile, stats, skillGroups, experiences, industries, education, certifications] =
    await Promise.all([
      prisma.profile.findFirst(),
      prisma.stat.findMany({ orderBy: { order: 'asc' } }),
      prisma.skillGroup.findMany({ orderBy: { order: 'asc' } }),
      prisma.experience.findMany({ orderBy: { order: 'asc' } }),
      prisma.industry.findMany({ orderBy: { order: 'asc' } }),
      prisma.education.findMany({ orderBy: { order: 'asc' } }),
      prisma.certification.findMany({ orderBy: { order: 'asc' } }),
    ]);

  return { profile, stats, skillGroups, experiences, industries, education, certifications };
}

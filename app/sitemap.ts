import type { MetadataRoute } from "next";
import { getJournals, getProjects } from "@/lib/data";
import { SITE_URL } from "@/lib/profile";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, journals] = await Promise.all([getProjects(), getJournals()]);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/portofolio`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/sertifikat`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/jurnal`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/cv`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  return [
    ...staticRoutes,
    ...projects.map((project) => ({
      url: `${SITE_URL}/portofolio/${project.id}`,
      lastModified: new Date(project.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...journals.map((journal) => ({
      url: `${SITE_URL}/jurnal/${journal.id}`,
      lastModified: new Date(journal.created_at),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}

import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { projectPath } from "@/lib/structured-data";

// `lastModified` vem de `site.updatedAt` (data fixa): com `new Date()` ela mudava a cada requisição,
// e um lastmod que nunca reflete uma alteração real é ignorado pelo Google.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updatedAt);

  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${site.url}${projectPath(project)}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}

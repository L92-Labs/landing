import type { MetadataRoute } from "next";
import { repositories } from "./catalog";
import { projectPath, siteOrigin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteOrigin}/` },
    ...repositories.map(({ name }) => ({ url: `${siteOrigin}${projectPath(name)}` })),
  ];
}

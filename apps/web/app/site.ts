export const siteName = "L92 Labs";
export const siteOrigin = "https://l92-labs.com";

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function projectImagePath(slug: string) {
  return `/og/${slug}.jpg`;
}

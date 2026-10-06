export const blogCategories = ['Cerraduras', 'Consejos', 'Accesos y comunidades'] as const;
export type BlogCategory = typeof blogCategories[number];

export function isBlogSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(slug) && !['indice', 'page', 'rss', 'sitemap'].includes(slug);
}

interface DatedEntry {
  id: string;
  data: { slug: string; draft: boolean; publishDate: Date; category: BlogCategory };
}

export function validateBlogSlugs<T extends DatedEntry>(entries: T[]): T[] {
  const owners = new Map<string, string>();
  for (const entry of entries) {
    const slug = entry.data.slug;
    if (!isBlogSlug(slug)) throw new Error(`Slug de blog inválido: ${slug}`);
    const owner = owners.get(slug);
    if (owner) throw new Error(`Slug de blog duplicado «${slug}»: ${owner} y ${entry.id}`);
    owners.set(slug, entry.id);
  }
  return entries;
}

export function publishedPosts<T extends DatedEntry>(entries: T[], now = new Date(), category?: BlogCategory): T[] {
  return validateBlogSlugs(entries)
    .filter(({ data }) => !data.draft && data.publishDate <= now && (!category || data.category === category))
    .sort((a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime() || a.data.slug.localeCompare(b.data.slug));
}

export const blogPath = (slug: string): string => `/blog/${slug}`;
export const formatBlogDate = (date: Date): string => new Intl.DateTimeFormat('es-ES', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(date);

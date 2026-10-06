import type { APIRoute } from 'astro';
import { getPublishedPosts, blogPath } from '../../lib/blog';

// Blog-only sitemap: the legacy site's global sitemap is deliberately untouched.
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  const entries = [
    `<url><loc>${new URL('/blog/indice', site).href}</loc></url>`,
    ...posts.map(({ data }) => `<url><loc>${new URL(blogPath(data.slug), site).href}</loc><lastmod>${(data.updatedDate ?? data.publishDate).toISOString()}</lastmod></url>`),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

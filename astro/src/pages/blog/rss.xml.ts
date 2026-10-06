import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPublishedPosts, blogPath } from '../../lib/blog';

export const GET: APIRoute = async ({ site }) => rss({
  title: 'Artículos de Tu Cerrajero Local',
  description: 'Información sobre cerraduras, puertas y gestión de accesos.',
  site: site!,
  trailingSlash: false,
  items: (await getPublishedPosts()).map(({ data }) => ({
    title: data.title, description: data.description, pubDate: data.publishDate,
    link: blogPath(data.slug), categories: [data.category],
  })),
  customData: '<language>es</language>',
});

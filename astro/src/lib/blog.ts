import { getCollection, type CollectionEntry } from 'astro:content';
import { publishedPosts, validateBlogSlugs, type BlogCategory } from './blogRules';
export { blogPath, formatBlogDate } from './blogRules';
export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(category?: BlogCategory): Promise<BlogPost[]> {
  return publishedPosts(await getCollection('blog'), new Date(), category);
}

export async function getRoutablePosts(): Promise<BlogPost[]> {
  const entries = validateBlogSlugs(await getCollection('blog'));
  return import.meta.env.DEV ? entries : publishedPosts(entries);
}

export async function getRelatedPosts(post: BlogPost, limit = 2): Promise<BlogPost[]> {
  return (await getPublishedPosts(post.data.category)).filter(({ id }) => id !== post.id).slice(0, limit);
}

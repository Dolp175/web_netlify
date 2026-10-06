import { readFile } from 'node:fs/promises';
import { glob } from 'astro/loaders';
import { readBlogFrontmatterDates } from './blogFrontmatter.mjs';

/** Keep Astro's loader/rendering; validate raw date tokens before schema coercion.
 * @returns {import('astro/loaders').Loader}
 */
export function blogLoader() {
  const loader = glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' });
  return {
    name: 'validated-blog-glob',
    async load(context) {
      await loader.load({
        ...context,
        async parseData(entry) {
          if (!entry.filePath) throw new Error(`${entry.id}: falta el archivo editorial de origen.`);
          const dates = readBlogFrontmatterDates(await readFile(entry.filePath, 'utf8'), entry.filePath);
          return context.parseData({ ...entry, data: { ...entry.data, ...dates } });
        },
      });
    },
  };
}

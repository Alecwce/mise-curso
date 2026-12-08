import { type CollectionEntry, getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_METADATA } from '@/lib/constants';

export async function GET(context: APIContext) {
  const courses = await getCollection('courses');

  return rss({
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    site: context.site || new URL(SITE_METADATA.siteUrl),
    items: courses.map((entry: CollectionEntry<'courses'>) => {
      const parts = entry.id.split('/');
      const course = parts[0];
      const module = parts[1];
      return {
        title: entry.data.title,
        description: entry.data.description,
        link: `/guias/${course}/${module}`,
        pubDate: new Date('2026-08-13'),
      };
    }),
    customData: '<language>es-PE</language>',
  });
}

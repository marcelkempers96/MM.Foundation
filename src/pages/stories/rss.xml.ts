import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context: any) {
  const stories = (await getCollection('stories'))
    .filter(s => !s.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'MiMaji Foundation Stories',
    description: 'News, impact stories, and water crisis explainers from MiMaji Foundation. Water access data, research, and analysis from Nairobi and East Africa.',
    site: context.site,
    items: stories.map(story => ({
      title: story.data.title,
      description: story.data.description,
      pubDate: story.data.date,
      link: `/stories/${story.id.replace(/\.md$/, '')}/`,
      categories: story.data.tags || [],
    })),
    customData: '<language>en</language><managingEditor>foundation@mimaji.org (MiMaji Foundation)</managingEditor>',
  });
}

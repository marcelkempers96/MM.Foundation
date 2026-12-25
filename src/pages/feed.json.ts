import { getCollection } from 'astro:content';

export async function GET() {
  const stories = (await getCollection('stories'))
    .filter((s: any) => !s.data.draft)
    .sort((a: any, b: any) => b.data.date.getTime() - a.data.date.getTime());

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: "MiMaji Foundation Stories",
    home_page_url: "https://mimaji.org/stories/",
    feed_url: "https://mimaji.org/feed.json",
    description: "News, impact stories, and water crisis explainers from MiMaji Foundation. Water access, quality testing, and data transparency in East Africa.",
    language: "en",
    authors: [{ name: "MiMaji Foundation", url: "https://mimaji.org" }],
    items: stories.map((story: any) => ({
      id: `https://mimaji.org/stories/${story.id.replace(/\.md$/, '')}/`,
      url: `https://mimaji.org/stories/${story.id.replace(/\.md$/, '')}/`,
      title: story.data.title,
      summary: story.data.description,
      date_published: story.data.date.toISOString(),
      tags: story.data.tags || [],
      authors: [{ name: story.data.author || "MiMaji Foundation" }],
      image: story.data.image ? `https://mimaji.org${story.data.image}` : undefined,
    })),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: { 'Content-Type': 'application/feed+json' }
  });
}

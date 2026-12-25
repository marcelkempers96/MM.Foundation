---
title: "Building a 95-Page NGO Site with Astro and Cloudflare Pages for $0/month"
published: true
description: "How MiMaji Foundation built a full-featured nonprofit website with 15 blog posts, an interactive map, RSS feeds, and comprehensive SEO — all on a static Astro site hosted free on Cloudflare Pages."
tags: astro, webdev, opensource, nonprofit
canonical_url: https://mimaji.org/stories/welcome-to-mimaji-foundation/
---

# Building a 95-Page NGO Site with Astro and Cloudflare Pages for $0/month

Small nonprofits often overpay for websites. WordPress hosting, premium themes, plugin subscriptions — it adds up fast for organisations that should be spending on their mission, not their tech stack.

Here's how we built the MiMaji Foundation website (https://mimaji.org) for literally zero monthly cost.

## The Stack

- **Astro 5** — static site generator, ships zero JavaScript by default
- **Cloudflare Pages** — free hosting with global CDN, automatic SSL, auto-deploy from GitHub
- **Formspree** — free tier (50 submissions/month) for the contact form
- **Leaflet.js** — interactive water data map (no API key needed)

**Total monthly cost: $0.** Only expense: domain registration (~$12/year).

## What we built

The site has **95 pages** including:

- 15 blog articles via Astro content collections
- ~60 auto-generated tag index pages
- An interactive MajiMap data platform (Leaflet.js pulling from OpenStreetMap + WPDx)
- RSS + JSON Feed
- Full structured data: Article, FAQ, HowTo, DataCatalog, BreadcrumbList JSON-LD
- OpenSearch XML for browser integration
- Cloudflare `_headers` for security headers
- `_redirects` for SEO-friendly URL aliases

## Key Astro Patterns

**Content collections with Zod schema validation:**

```typescript
const stories = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tags: z.array(z.string()).optional(),
    readingTime: z.string().optional(),
    // ...
  }),
});
```

**Dynamic tag pages from frontmatter:**

Each story has tags in its frontmatter. A `[tag].astro` page generates index pages for every unique tag — turning 15 stories into ~60 indexable URLs.

**Per-page SEO props:**

Each page passes unique keywords, description, and OG image to the layout, which passes them to the SEO component. No global keyword spam.

**Sitemap priority customisation:**

```javascript
sitemap({
  serialize(item) {
    if (item.url.includes('/stories/')) item.priority = 0.9;
    if (item.url === 'https://mimaji.org/') item.priority = 1.0;
    return item;
  }
})
```

## Performance

- Build time: ~2 seconds for all 95 pages
- Lighthouse: near-perfect scores
- First Contentful Paint: sub-second globally (Cloudflare CDN)
- Zero layout shift (all images have width/height)

## SEO Infrastructure

The site has more structured data than most enterprise sites:

- NGO + WebSite + WebPage schemas on every page
- BreadcrumbList on every subpage
- Article with author, dates, keywords on stories
- FAQ + HowTo on key pages
- DataCatalog + Dataset on the map page
- DonateAction, JoinAction, EducationalEvent on relevant pages
- SiteNavigationElement listing all nav items

## What I'd do differently

- Use Astro's image optimisation (`astro:assets`) for automatic WebP conversion
- Add i18n for Swahili content
- Set up Cloudflare Web Analytics (free, privacy-friendly)

## Check it out

- **Site:** https://mimaji.org
- **MajiMap:** https://mimaji.org/majimap/
- **Repo:** https://github.com/marcelkempers96/MM.Foundation

If you're building for a nonprofit, consider this stack. The tech is free. The setup takes a day. The impact lasts.

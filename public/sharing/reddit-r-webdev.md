# r/webdev Post

**Title:** Built a 95-page static NGO site with Astro + Cloudflare Pages — open source, $0/month

**Body:**

Sharing a project I built for a water access foundation in Nairobi. The brief was: professional NGO website, SEO-driven, zero ongoing costs, no backend.

**Stack:**
- Astro 5 (static output)
- Vanilla CSS (custom properties, no framework)
- Leaflet.js for interactive water data map
- Cloudflare Pages (auto-deploys from GitHub)
- Formspree for contact form
- @astrojs/sitemap + @astrojs/rss

**Features:**
- 95 pages total (15 blog posts via content collections, ~60 tag index pages, main sections)
- Full structured data: Article, FAQ, HowTo, DataCatalog, BreadcrumbList, NGO JSON-LD per page
- RSS + JSON Feed
- OpenSearch XML
- IndexNow integration (Bing, Yandex)
- Cloudflare _headers for security headers + caching
- _redirects for SEO-friendly URL aliases
- Custom 404

**Performance:**
- Zero JS shipped on most pages (Astro islands — only the mobile nav toggle and scroll observer)
- Build time: ~2 seconds for all 95 pages
- Lighthouse: near-perfect scores

**Interesting patterns:**
- Content collections for blog with Zod schema validation
- Dynamic tag index pages generated from frontmatter tags
- Per-page unique keywords via prop drilling through layouts
- Sitemap priorities customized by page type

Site: https://mimaji.org
Repo: https://github.com/marcelkempers96/MM.Foundation

**Tags/Flair:** Showoff Saturday, Astro, Static Site

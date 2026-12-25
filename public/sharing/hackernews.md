# Hacker News Post

**Title:** MajiMap: Open water quality and pricing data platform for Nairobi

**URL:** https://mimaji.org/majimap/

**HN Comment (post as first comment):**

MajiMap is a public data platform we built to make water pricing and quality visible across Nairobi. The core problem: residents in informal settlements pay up to 10x more per litre than those in piped neighbourhoods, and most of that water is never tested.

The map fuses three data sources:
1. Our field surveys (door-to-door price collection + TDS water quality testing)
2. OpenStreetMap water points (live Overpass API query)
3. Water Point Data Exchange (WPDx) dataset for Kenya

Tech: Leaflet.js on a static Astro site, hosted on Cloudflare Pages. No backend — the map loads OSM data via Overpass and WPDx via CSV at build time.

We're part of MiMaji Foundation (https://mimaji.org), a water access nonprofit in Nairobi. The commercial side is MiMaji (https://mimaji.co.ke), a water delivery platform where every order supports the foundation.

We also built a QR code verification system for water bottles — scan and see source, treatment, quality test results: https://mimaji.org/know-your-water/

Would love feedback on the data approach. We're planning to add community-submitted price reports and expand to other East African cities.

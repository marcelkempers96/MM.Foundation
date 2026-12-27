# Hacker News: Free Water Quality Checker

**Title:** Show HN: Free water quality checker — enter TDS/pH or do a visual check, get WHO safety verdict

**URL:** https://mimaji.org/tools/water-quality-check/

**Text (for Show HN comment):**

Built this as part of MiMaji Foundation's water tools platform. It's a free, browser-based water quality checker that works two ways:

1. **If you have a TDS meter:** Enter TDS, pH, turbidity. Get an instant SAFE/CAUTION/UNSAFE verdict compared against WHO guidelines and your country's national standards (20 countries supported).

2. **If you don't have a meter:** Answer questions about color, smell, taste, and sediment. Get a preliminary assessment with specific treatment recommendations.

Features:
- Composite 0-100 quality score with visual gauge meters
- Country-specific standards (Kenya KEBS, India BIS, US EPA, UK DWI, etc.)
- Treatment recommendation engine (tells you exactly what filter/method to use)
- Test history saved locally
- Printable water quality certificate
- No signup, no data sent to any server

Part of a larger suite of free water tools at https://mimaji.org/tools/ including a global water point finder, price calculator, and impact tracker.

Built with vanilla HTML/CSS/JS, no frameworks. The whole site is Astro + Cloudflare Pages, $0/month hosting.

Source: https://github.com/marcelkempers96/MM.Foundation

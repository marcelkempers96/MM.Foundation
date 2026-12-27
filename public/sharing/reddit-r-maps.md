# r/MapPorn: Water Points Worldwide from OpenStreetMap

**Title:** [OC] Every drinking water point, borehole, spring, and free refill station mapped worldwide using OpenStreetMap data

**Body:**

I built an interactive map that queries OpenStreetMap's Overpass API in real time to show every tagged water point anywhere you zoom in.

**What you see:**
- Green dots: drinking water taps and kiosks
- Brown dots: boreholes and wells
- Teal dots: natural springs
- Blue dots: water works and towers
- Purple dots: free refill points (cafes/restaurants with drinking_water=yes)

**How it works:**
Zoom to level 12+ on any area, and the map auto-queries the Overpass API for water-related nodes within your viewport. Results are cached so the same area isn't re-fetched.

**Try it:** https://mimaji.org/tools/global-water-map/

**Interesting patterns I've noticed:**
- Europe has dense fountain/tap coverage in city centers
- Sub-Saharan Africa has visible clusters around NGO projects (boreholes)
- Japan and South Korea have excellent public water infrastructure tagging
- Rural areas everywhere show how far people walk for water

Built as part of MiMaji Foundation's free water tools: https://mimaji.org/tools/

Data: OpenStreetMap contributors (ODbL license)

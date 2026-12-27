# OpenStreetMap Community Forum Post

**Title:** MiMaji Foundation: Community Water Point Mapping for East Africa and Beyond

**Forum:** community.openstreetmap.org

---

Hi OSM community,

I'm sharing a project that relies heavily on OpenStreetMap water data and contributes back to it.

**MiMaji Foundation** (https://mimaji.org) is a water access NGO based in Nairobi, Kenya. We've built a suite of free, browser-based water tools that use OSM data:

- **Global Water Map** (https://mimaji.org/tools/global-water-map/) — queries the Overpass API in real-time as users pan and zoom. Shows `amenity=drinking_water`, `man_made=water_tap`, `man_made=water_well`, `natural=spring`, and refill points (`drinking_water=yes` on cafes/restaurants).
- **Find Water Near Me** (https://mimaji.org/tools/find-water/) — GPS-based nearest water point finder using live Overpass queries. Works worldwide.
- **MajiMap Nairobi** (https://mimaji.org/majimap/) — cached Overpass data for Nairobi + WPDx data for Kenya.

**How we contribute back:**
We accept community water point submissions at https://mimaji.org/tools/submit-water-point/. Users drop a pin, select the water type, and submit. We verify submissions and plan to contribute verified points back to OSM via organized import proposals (following OSM import guidelines).

**Technical details:**
- Built with Astro (static site), Leaflet with `preferCanvas: true` for performance
- All map tools use `L.circleMarker` to handle 20K+ points without lag
- Overpass queries use the `around` syntax for radius-based searches
- Data attribution: `© OpenStreetMap contributors · MajiMap by MiMaji Foundation`

**What we're looking for:**
- Feedback on our Overpass query coverage (are we missing important water-related tags?)
- Advice on the best process for contributing verified community submissions back to OSM
- Mappers in East Africa who'd like to collaborate on water infrastructure mapping

The entire site is open source: https://github.com/marcelkempers96/MM.Foundation

Thanks for building the data layer that makes tools like ours possible.

— MiMaji Foundation
https://mimaji.org

# r/science Post

**Title:** Citizen science project maps water infrastructure worldwide using OpenStreetMap — 300,000+ drinking water points and growing

**Body:**
OpenStreetMap currently contains over 300,000 nodes tagged as drinking water sources worldwide (amenity=drinking_water, man_made=water_tap, man_made=water_well, natural=spring, etc.).

MiMaji Foundation has built tools that make this data accessible to non-technical users:

- **Global Water Map** — browse any area, water points load automatically at zoom level 12+: https://mimaji.org/tools/global-water-map/
- **Find Water Near Me** — GPS-powered nearest water point finder with Haversine distance calculation: https://mimaji.org/tools/find-water/
- **Submit a Water Point** — citizens can add new water points via a web form with Leaflet pin-drop: https://mimaji.org/tools/submit-water-point/

The Kenya-specific dataset includes 21,310 water points from the Water Point Data Exchange (WPDx), with status tracking (functional, non-functional, unknown), source type, and management data.

All tools use Leaflet with canvas rendering (preferCanvas: true) for performance — the Kenya map handles 21K markers without lag.

The goal: 1,000 community-submitted water points by end of 2027.

**Tags:** Citizen Science, Water, OpenStreetMap, Data

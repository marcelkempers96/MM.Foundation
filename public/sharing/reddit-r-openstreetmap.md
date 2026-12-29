# r/openstreetmap Post

**Title:** Built a tool that queries Overpass API in real-time to find water points near any GPS location worldwide

**Body:**
I work with MiMaji Foundation (water access nonprofit). We built a "Find Water Near Me" tool that:

1. Gets the user's GPS position
2. Queries Overpass API with an `around:5000` radius for water-related tags:
   - amenity=drinking_water, amenity=water_point
   - amenity=fountain (drinking_water!=no)
   - man_made=water_tap, water_well, water_works, water_tower
   - natural=spring
   - drinking_water=yes (catches miscellaneous nodes)
   - refill=yes (free refill points at cafes/restaurants)
3. Shows the 10 nearest results with Haversine distance, walking time, and Google Maps directions

Try it: https://mimaji.org/tools/find-water/

We also have a global map that auto-queries Overpass when you zoom to level 12+: https://mimaji.org/tools/global-water-map/

Tech: Leaflet, preferCanvas:true, L.circleMarker for performance, 3 Overpass endpoint fallbacks, localStorage caching.

Would love feedback from the OSM community on additional tags we should query, or if anyone wants to help improve water point coverage in underserved areas.

**Tags:** OpenStreetMap, Overpass, Water, Tools

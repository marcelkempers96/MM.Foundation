---
title: "How OpenStreetMap Water Data Works (And How You Can Add To It)"
description: "OpenStreetMap stores water infrastructure data using specific tags. Here is how the system works, what MiMaji uses, and how your submissions become part of the global map."
date: 2026-11-25
author: "MiMaji Foundation"
category: "explainer"
image: "/kenya-floods-droughts-water-stress-climate.png"
imageAlt: "MiMaji Foundation water research data from Kilimani, Nairobi"
tags: ["OpenStreetMap", "water data", "OSM tags", "water mapping", "open data", "MajiMap"]
readingTime: "5 min read"
---

OpenStreetMap is the Wikipedia of maps. Anyone can edit it. And buried in its 10 billion data points is some of the most important water infrastructure data on earth.

## How OSM stores water points

Every water source in OpenStreetMap is stored as a node (a point on the map) with specific tags. The main ones:

- **amenity=drinking_water**: a public tap or fountain intended for drinking
- **amenity=water_point**: a general water access point
- **man_made=water_tap**: a tap, often shared or public
- **man_made=water_well**: a dug well or borehole
- **man_made=water_tower**: a water storage tower
- **natural=spring**: a natural water spring
- **drinking_water=yes**: added to any node (a cafe, a park) that offers free drinking water

Each tag can carry additional information: the operator, opening hours, whether payment is required, and even the water source type (borehole, piped, rainwater).

## What MiMaji pulls from OSM

MiMaji Foundation's tools, including [MajiMap](/majimap/), [Find Water](/tools/find-water/), and the [Global Water Map](/tools/global-water-map/), query OpenStreetMap in real time using the Overpass API. When you open Find Water and tap "Find My Location," the tool sends a query to OSM asking: "Show me every node tagged with water-related tags within 5 kilometres of this point."

The results come back as GeoJSON, and MiMaji plots them on the map with colour-coded markers. Green for taps and kiosks, brown for wells and boreholes, teal for springs, purple for free refill points at cafes and restaurants.

This means the data is live. If someone adds a water point to OSM today, it shows up in MiMaji's tools tomorrow.

## How your submissions reach OSM

When you [submit a water point through MiMaji](/tools/submit-water-point/), the data goes to our team for verification. We check the coordinates, confirm the water point type, and validate quality information. Once verified, we add it to OpenStreetMap using the appropriate tags.

This is important because OSM has quality standards. Random or inaccurate data degrades the map for everyone. MiMaji acts as a verification layer: you submit, we check, the global map improves.

## The scale of OSM water data

As of 2026, OpenStreetMap contains approximately:

- 300,000+ amenity=drinking_water nodes
- 150,000+ man_made=water_well nodes
- 50,000+ natural=spring nodes
- Hundreds of thousands of additional water infrastructure elements (towers, works, reservoirs)

Coverage varies enormously by region. Western Europe and Japan are well-mapped. Sub-Saharan Africa, South Asia, and parts of Latin America have massive gaps. This is where your submissions matter most.

## Why OSM beats proprietary data

Unlike Google Maps or government databases, OSM data is open. Anyone can use it, build on it, or redistribute it. This matters for water access because:

1. NGOs can use it for free (no licensing costs)
2. Governments can integrate it into national water plans
3. Researchers can analyse it for academic work
4. Apps like MiMaji can build tools on top of it

The more water points on OSM, the more tools can be built, and the more people find water.

## Add your point

Every water point you know that is not on the map is a gap someone else has to walk around. [Submit it through MiMaji](/tools/submit-water-point/) and it becomes part of the world's largest open map.

**[Add a water point to the map](/tools/submit-water-point/)**

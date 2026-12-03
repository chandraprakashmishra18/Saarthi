# Saarthi travel map

The `/map` page is a destination discovery view built into the existing React/Vite frontend. It uses an OpenStreetMap embed and keeps the contributor attribution visible. No map SDK, API key or paid map service is required.

## Included

- Approximate editorial markers for curated places across India and nearby Nepal. Coordinates are for discovery context and are not navigation-grade.
- Selectable markers and place cards, plus text search across destination, region and experience.
- Region filtering and a selected-place summary.
- Links to matching Saarthi destination guides when the guide is present in the current catalog.
- External Google Maps destination search and origin/destination directions links. These are ordinary Google Maps URLs and do not use an API key.
- Responsive map, selected-place panel and destination cards, with reduced-motion support.

The map depends on OpenStreetMap availability. The curated marker catalog is in `apps/frontend/src/TravelMap.jsx`; add a matching guide slug when expanding it. Editorial coordinates and the overlay are intentionally approximate.

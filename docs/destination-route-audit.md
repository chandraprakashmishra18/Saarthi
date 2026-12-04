# Destination and discovery route audit — 2026-12-03

The frontend uses React Router and `openDestination` pushes `/destinations/<slug>`. Known slugs resolve from the remote catalog or the existing demo catalog; the card-level interaction now opens the route and is keyboard accessible. Source/build verification: **PASS**. Live interaction against the edited build: **NOT TESTED** because the browser-connected `localhost:5173` served a stale, separate preview and the newly started local server was unreachable from the browser.

| Destination | Route | Detail data | Source check |
|---|---|---|---|
| Dehradun | `/destinations/dehradun` | Dehradun demo guide; credited Dehradun photo | PASS |
| Nepal | `/destinations/nepal` | Nepal demo guide; Nepal video/photo | PASS |
| Uttarakhand | `/destinations/uttarakhand` | Uttarakhand guide; destination photo | PASS |
| Himachal Pradesh | `/destinations/himachal-pradesh` | Himachal guide; destination photo | PASS |
| Gulmarg | `/destinations/gulmarg` | Gulmarg guide; matching video/photo | PASS |
| Ladakh | `/destinations/ladakh` | Ladakh guide; matching video/photo | PASS |
| Kashmir | `/destinations/kashmir` | Kashmir guide; matching video/photo | PASS |
| Rajasthan | `/destinations/rajasthan` | Rajasthan guide; destination photo | PASS |
| Kerala | `/destinations/kerala` | Kerala guide; matching video/photo | PASS |
| Goa | `/destinations/goa` | Goa guide; destination photo | PASS |
| Sikkim | `/destinations/sikkim` | Sikkim guide; destination photo | PASS |
| Meghalaya | `/destinations/meghalaya` | Meghalaya guide; destination photo | PASS |
| Arunachal Pradesh | `/destinations/arunachal-pradesh` | Arunachal guide; destination photo | PASS |
| Spiti Valley | `/destinations/spiti-valley` | Spiti guide; destination photo | PASS |
| Varanasi | `/destinations/varanasi` | Varanasi guide; matching video/photo | PASS |

Destination details expose description, popular places, experiences, best-time guidance, save and itinerary actions, related guide content and back navigation. Hidden gems and local food use the matching `destinationGuides` entries. Community story cards appear when matching posts exist. Browser back/forward and rendered-page checks: **NOT TESTED**.

## Categories and experience guides

All eight requested category slugs are represented in `categorySlugs`: Adventure (`adventure`), Peace & solitude (`peace`), Mountains (`mountains`), Culture & heritage (`heritage`), Food & flavours (`food`), Spirituality (`spirituality`), Wildlife & nature (`wildlife`), and Hidden Gems (`hidden-gems`). `/discover?category=<slug>` sets the filter and heading. Experience cards link to `/experiences/<slug>` and provide duration, traveller fit, matching places and a planner action. Source/build verification: **PASS**. Each category's live filtered results, every experience route, and browser history: **NOT TESTED**.

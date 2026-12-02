# Saarthi media inventory

Inventory from the media shipped in `apps/frontend/public` and visual inspection of each local MP4 in the browser on 2026-12-03. No image files were present in the frontend public directory. All public clips showed moving frames in the browser and are served as MP4. MP4 track dimensions and rotation matrices were read from the container metadata; the public clip frames whose title cards appear inverted have no rotation metadata, so their 180° correction is applied per asset in the central frontend map.

| Asset | Type / dimensions | Visual subject from frames | Destination mapping | Orientation / playback |
| --- | --- | --- | --- | --- |
| `hero-ladakh.mp4` | MP4, 1280×720, 16:9 | High-altitude rocky canyon and road | Ladakh; homepage hero, Adventure and Mountains | Upright; played in browser |
| `tropical-escape.mp4` | MP4, 1280×720, 16:9 | Mountain landscape and prayer flags; title says Ladakh | Ladakh alternate footage; not used for destination cards | 180° frame correction; played in browser |
| `forest-retreat.mp4` | MP4, 1280×720, 16:9 | Snow-covered mountain forest; title says Gulmarg | Gulmarg; Peace and solitude | 180° frame correction; played in browser |
| `creator-inspiration.mp4` | MP4, 1280×720, 16:9 | Aerial tropical beach and palm-lined road; exact location is not identifiable | Unmapped; used only as a general story feature | 180° frame correction; played in browser |
| `table-stories.mp4` | MP4, 736×414, ~16:9 | Varanasi ghats, riverfront and boats at dusk | Varanasi; Culture and heritage | Upright; played in browser |
| `style-moments.mp4` | MP4, 702×396, ~16:9 | Coastal water and shoreline; exact location not identifiable | Unmapped; no destination claims | Upright; played in browser |
| `garden-celebration.mp4` | MP4, 1280×720, 16:9 | Aerial forest and river; exact location not identifiable | Unmapped; no destination claims | 180° frame correction; played in browser |

## Original source files

`apps/frontend/public/media-originals/` contains these portrait MP4s (720×1280, 9:16, zero-degree track rotation metadata):

| Asset | Visual subject from decoded frames | Orientation / playback |
| --- | --- | --- |
| `hero-ladakh.mp4` | High-altitude canyon, road and settlement scenery | Portrait framing; frame decoded in browser |
| `forest-retreat.mp4` | Gulmarg snow forest and mountain title card | Source title reads sideways in portrait; frame decoded in browser |
| `tropical-escape.mp4` | Ladakh mountain trail and yak caravan | Source frame reads sideways in portrait; played in browser |

These sources are not used by the frontend; the public landscape versions are used. The originals remained unchanged.

## Destination coverage

Verified local footage is mapped centrally in `apps/frontend/src/media.js` for Ladakh, Gulmarg, and Varanasi. Kashmir, Kerala, Manali, Rishikesh, Jaipur, Goa, Uttarakhand, and the remaining demo destinations have no verified matching local asset and therefore show the branded destination fallback. The coastal, forest-river, and generic landscape clips remain unassigned rather than being presented as locations they do not identify. MongoDB `heroMediaUrl` values are ignored until their footage is individually reviewed; this prevents stale or incorrect database URLs from leaking into cards.

## Playback and framing

All public videos use `object-fit: cover` in their existing media containers. Their object positions are configured per file in `media.js`. Video `src` values are attached only after the element reaches the viewport (except the active hero/detail priority clips); IntersectionObserver pauses offscreen playback. No videos or source files were downloaded or re-encoded as part of this audit.

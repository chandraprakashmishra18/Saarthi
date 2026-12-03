# Final media audit — 2026-12-03

## Scope and limits

The seven shipped public MP4 assets exist under `apps/frontend/public/media/`. The asset map and catalog were reviewed in source. This environment did not provide `ffprobe` or `ffmpeg`, and the local Vite server could not be reached from the shell for HTTP status checks. The existing `docs/media-inventory.md` says that frames were visually checked and four clips were rotated; `docs/MEDIA_CATALOG.md` conflicts with it on clip subjects and the number of rotated clips. Those claims cannot be independently confirmed here. Orientation status below therefore records the existing claim and marks fresh visual verification **NOT TESTED**.

## Shipped video inventory

| Filename | Placement(s) | Source subject / mapping | Orientation | Playback checks |
|---|---|---|---|---|
| `hero-ladakh.mp4` | Home hero; Adventure and Mountains cards; Ladakh cards/detail; featured placement | Ladakh-like high-altitude canyon, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; browser page showed hero readyState 4; full playback/sound **NOT TESTED** |
| `tropical-escape.mp4` | Nepal destination and featured placement | Nepal title card, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| `forest-retreat.mp4` | Gulmarg destination and featured placement | Gulmarg forest/mountain title, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| `creator-inspiration.mp4` | Kerala destination and featured placement | Kerala title card, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| `garden-celebration.mp4` | Kashmir destination | Kashmir title card, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| `table-stories.mp4` | Varanasi destination; Religious journeys; Culture & heritage card | Varanasi ghats/riverfront, per `src/media.js` | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| `style-moments.mp4` | Generic creator sample reel and homepage placement | Coastal clip; exact location intentionally unverified | Existing inventory reports upright; fresh frame check **NOT TESTED** | File exists; URL status and full playback **NOT TESTED** |
| Creator-uploaded videos | Stories, profiles and destination story feeds; stored in MongoDB | User-provided MP4/WebM; location comes from post metadata | **NOT TESTED** per upload | Upload accepts MP4/WebM; API response MIME/range behavior requires running MongoDB/API and browser testing (**NOT TESTED**) |

Video orientation is never corrected with CSS. The rendered video element uses `object-fit: cover`; source files remain the selected media. `media-originals/` contains three files, not a complete seven-file source archive.

## Image/media assignments

Destination stills use the attributed Commons mappings in `src/media.js`. Supplied video mappings are limited to the places documented above; the generic creator clip is not attributed to a location. Dehradun uses its credited Dehradun photograph. Other demo destinations use matching credited destination images where a supplied video is absent. External Commons URLs and their licensing pages were not reachable for HTTP verification in this run (**NOT TESTED**).

## Route and playback implementation

The shared `MediaVideo` component lazy-attaches source URLs when an element enters the viewport, pauses it when inactive/offscreen, starts muted, offers a keyboard-operable sound toggle and shows a load/failure state. A shared audio-owner coordinator mutes and pauses the prior audio owner. Backend uploads validate supported content types and byte ranges are served by `routes/media.js`. These are source-level findings; simultaneous playback, actual audio, error fallback, network range behavior and all browser codecs remain **NOT TESTED**.

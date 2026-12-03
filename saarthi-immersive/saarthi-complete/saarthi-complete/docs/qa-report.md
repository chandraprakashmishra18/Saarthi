# Saarthi QA report — 2026-12-03

## Changes covered

- Destination cards now open their destination route from the full card surface and support Enter/Space keyboard activation.
- Category imagery is destination-specific and credited. The experience directory uses eight real image-backed category guides rather than duplicate video/gradient cards.
- Each category guide has a shareable `/experiences/<slug>` route with duration, traveller fit, related destinations, discovery and itinerary actions.
- Video loading feedback and muted playback rejection handling are present in the shared player.

## Verification matrix

| Requirement | Result | Evidence / limitation |
|---|---|---|
| Frontend production build | **PASS** | `npm run build` completed; 1,583 modules transformed. |
| Backend JavaScript syntax | **PASS** | `node --check` run for files under `apps/backend/src` completed without syntax errors. |
| Static media files exist | **PASS** | Seven public MP4 files enumerated in `apps/frontend/public/media/`. |
| Every media URL returns HTTP 200 | **NOT TESTED** | Shell requests to the local Vite endpoint timed out/refused; external Commons URLs could not be verified. |
| Destination route mapping | **PASS (source)** / **NOT TESTED (browser)** | Fifteen demo destinations map to individual slugs; preview browser was a stale server. |
| All eight category slug mappings | **PASS (source)** / **NOT TESTED (browser)** | URL/category mapping and guide data inspected; rendered filtering not interacted with on current build. |
| Every experience detail page | **PASS (source/build)** / **NOT TESTED (browser)** | Eight guide routes/data are present; direct navigation on the current build unavailable. |
| Video playback across surfaces | **NOT TESTED** | Hero source reported `readyState: 4` in the stale preview; remaining surfaces and errors were not validated. |
| Sound ON/OFF and single simultaneous audio | **NOT TESTED** | Source coordinator inspected; no reliable live build for interaction testing. |
| Physical orientation of all videos | **NOT TESTED** | No `ffprobe`/`ffmpeg` available; existing two inventory documents conflict on media subjects/rotation counts. |
| Responsive desktop/tablet/mobile layout | **NOT TESTED** | Current browser preview was stale; edited server was unreachable in browser. |
| Browser console and network failures | **NOT TESTED** | Stale preview had React Router future-flag warnings; it cannot validate edited build network behavior. |
| Backend API responses, auth/session, MongoDB | **NOT TESTED** | Backend requires configured environment and MongoDB; no API instance could be started here. |
| Back/forward history and card click UX | **NOT TESTED** | Live preview mismatch prevented a valid interaction check. |

## Known verification gap

This is not a full acceptance pass. The frontend build and source-level mappings pass, but browser interaction, HTTP media status, all-video frame inspection, live audio behavior, responsive rendering, API/MongoDB and network checks still need a browser-connected app instance serving this workspace plus a media inspection tool. `docs/MEDIA_CATALOG.md` and `docs/media-inventory.md` currently contradict each other about the supplied video subjects and re-encoding count; resolve that against the actual frames before making a definitive orientation claim.

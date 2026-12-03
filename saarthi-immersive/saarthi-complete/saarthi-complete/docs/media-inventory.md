# Saarthi media inventory — inspected from the uploaded ZIP

## Inspection method
All seven files in `apps/frontend/public/media/` were decoded with FFmpeg and sampled as contact-sheet frames. Video stream metadata was checked with ffprobe. The supplied files are H.264 MP4 with AAC stereo audio. The hero clip was the one visibly inverted asset and has been physically re-encoded 180 degrees; no CSS rotation is used.

## Public video inventory

| File | Identified content from sampled frames | Mapping | Orientation after repair | Duration | Audio |
|---|---|---|---|---:|---|
| `hero-ladakh.mp4` | Ladakh canyon/road, in-frame title | Homepage hero, Ladakh, Adventure, Mountains | Upright; physically rotated 180° in encoded frames | 30.91 s | AAC stereo preserved |
| `creator-inspiration.mp4` | Kerala landscape with in-frame Kerala title | Kerala | Upright | 14.47 s | AAC stereo |
| `forest-retreat.mp4` | Snowy Gulmarg forest/mountains with Gulmarg title | Gulmarg | Upright | 20.50 s | AAC stereo |
| `garden-celebration.mp4` | Kashmir valley/river landscape with Kashmir title | Kashmir | Upright | 18.14 s | AAC stereo |
| `tropical-escape.mp4` | Nepal-themed lamp/diya imagery and Nepal title | Nepal / religious travel placement only where context is explicit | Upright | 11.45 s | AAC stereo |
| `table-stories.mp4` | Varanasi riverfront and ghats at dusk | Varanasi and religious/cultural journeys | Upright | 16.28 s | AAC stereo |
| `style-moments.mp4` | Twilight mountain/coastal landscape; no verifiable place title | Generic creator sample only; no location claim | Upright | 16.88 s | AAC stereo |

## Orientation correction
`hero-ladakh.mp4` was upside down in the source frames (the in-frame LADAKH title was inverted). It was re-encoded with a 180-degree transform (`hflip,vflip`) into H.264/yuv420p, with the original AAC audio stream copied. The resulting sampled frame shows the LADAKH title upright. The final file remains 1280×720 and is 30.91 seconds long.

## Image mappings
Destination stills are configured in `apps/frontend/src/media.js` and use credited Wikimedia Commons `Special:FilePath` URLs. They remain network-dependent. A browser with no access to Wikimedia may show the local fallback treatment; the image source URLs were not HTTP-verified in this environment.

## Known limitations
- Creator-uploaded video orientation cannot be guaranteed before upload; the current upload pipeline accepts MP4/WebM and does not transcode or inspect uploaded orientation.
- The Nepal clip is a Nepal-themed title/visual sequence, not a documentary location-identifiable shot of a particular Nepal landmark.
- The generic creator sample intentionally has no destination attribution.
- Browser playback and real sound toggling require a running frontend and browser; source-level fixes are documented separately in `qa-report.md`.

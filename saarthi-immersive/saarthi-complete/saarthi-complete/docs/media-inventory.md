> **Audit status:** This document contains earlier claims that conflict with other media records about clip subjects and rotation counts. Do not rely on its orientation claims as a fresh verification. See [media-audit-final.md](media-audit-final.md) for the current per-file inventory and explicit verification status.

# Saarthi media inventory

Inventory from decoded media frames and file inspection on 2026-12-03. All seven public clips are landscape MP4 files. The four inverted clips have been physically re-encoded with a 180-degree frame transform; no CSS rotation is used. Each re-encode keeps the original AAC audio stream by copying it unchanged.

| Asset | Type / dimensions | Visual subject from frames | Destination mapping | Orientation / playback |
| --- | --- | --- | --- | --- |
| `hero-ladakh.mp4` | MP4, 1280×720, 16:9 | High-altitude rocky canyon and road | Ladakh; homepage hero and matching destination | Upright; H.264/AAC |
| `tropical-escape.mp4` | MP4, 1280×720, 16:9 | Nepal footage with legible title card | Nepal; featured placement and destination | Physically re-encoded upright; H.264/AAC |
| `forest-retreat.mp4` | MP4, 1280×720, 16:9 | Snow-covered mountain forest; title says Gulmarg | Gulmarg; featured placement and destination | Physically re-encoded upright; H.264/AAC |
| `creator-inspiration.mp4` | MP4, 1280×720, 16:9 | Kerala landscapes; title card identifies Kerala | Kerala; featured placement and destination | Physically re-encoded upright; H.264/AAC |
| `garden-celebration.mp4` | MP4, 1280×720, 16:9 | Kashmir forest and river valley with title | Kashmir destination page | Physically re-encoded upright; H.264/AAC |
| `table-stories.mp4` | MP4, 736×414, ~16:9 | Varanasi ghats, riverfront and boats at dusk | Varanasi; religious journeys | Upright; H.264/AAC |
| `style-moments.mp4` | MP4, 702×396, ~16:9 | Coastal water and shoreline; exact location not identifiable | Creator sample only; location explicitly unverified | Upright; H.264/AAC |

The four re-encoded clips retain their original durations, 1280×720 dimensions, and 44.1 kHz stereo AAC tracks. Frame grabs were visually inspected after re-encoding. The re-encoded H.264 video uses CRF 19, medium preset, and yuv420p. The original public binaries are kept in the local temporary backup `saarthi-original-media-backup` for rollback and are not part of the app build.

## Destination coverage

Eight featured placements are shown on the home page: creator sample (`style-moments.mp4`), Dehradun (photo), religious journeys (Varanasi clip), Nepal (clip), Varanasi (clip), Ladakh (clip), Gulmarg (clip), and Kerala (clip). Kashmir footage is mapped to its destination detail page. Dehradun has no matching supplied video and uses a credited image fallback. Kashmir, Arunachal Pradesh, and Spiti Valley now also have credited Commons image fallbacks. Destination stills retain Wikimedia Commons source links and creator/license credits.

## Playback and framing

Videos use `object-fit: cover`; `src` values are attached only after the element reaches the viewport (except priority clips). IntersectionObserver pauses offscreen playback. Rendered videos use the shared accessible sound control, start muted, and participate in a single-audio-owner coordinator. Missing destination video uses its destination image fallback.

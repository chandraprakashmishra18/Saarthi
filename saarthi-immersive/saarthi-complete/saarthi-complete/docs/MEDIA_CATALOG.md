> **Audit status:** This document contains earlier claims that conflict with other media records about clip subjects and rotation counts. Do not rely on its orientation claims as a fresh verification. See [media-audit-final.md](media-audit-final.md) for the current per-file inventory and explicit verification status.

# Supplied media catalog and orientation

All seven supplied video clips are included in `apps/frontend/public/media/`. The five portrait source clips were rotated clockwise into true 16:9 landscape MP4 streams (1280x720) for the web player; they were not merely rotated with CSS. Their original, unmodified files are preserved in `apps/frontend/public/media-originals/`. Two clips were already landscape and remain unchanged.

- `hero-ladakh.mp4` — selected homepage hero, 30.9s, 1280x720 landscape.
- `forest-retreat.mp4` — mountain/forest journey clip, 20.4s, 1280x720 landscape.
- `tropical-escape.mp4` — Kashmir valley visual, 11.3s, 1280x720 landscape.
- `garden-celebration.mp4` — editorial/social clip, 18.1s, 1280x720 landscape.
- `creator-inspiration.mp4` — editorial creator clip, 14.5s, 1280x720 landscape.
- `style-moments.mp4` — already-landscape clip, 16.9s, 702x396.
- `table-stories.mp4` — already-landscape clip, 16.2s, 736x414.

The source clips are preserved. Rotation changes orientation, not the recorded detail: it does not create native 4K/8K source detail. Browser delivery uses the landscape files in the hero, destination cards, emotion cards and editorial story section. The state carousel uses only labels supported by supplied footage; remaining entries are marked as needing approved destination-specific media rather than claiming unrelated footage represents them.


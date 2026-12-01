# Saarthi — Immersive Landing Page

A full-screen, scroll-driven travel-story landing page built with React, Vite, Framer Motion and Lucide React.

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this ZIP.
3. Open the `saarthi-immersive` folder in VS Code.
4. Open the VS Code terminal in that folder.
5. Run:

```bash
npm install
npm run dev
```

6. Open the localhost URL printed by Vite (usually http://localhost:5173).

## Included
- Full-viewport looping video backgrounds
- Scroll-driven crossfade between Kashmir and Ladakh chapters
- Quote overlays:
  - “Best Experience of 2026.” — Prashant Mishra
  - “We ain't tensed, we trekked.”
- Responsive navigation and sound toggle
- Reduced-motion support

## Video files
The two supplied MP4 clips are rotated into landscape orientation and exported as 1920×1080 MP4 files in `public/videos/` as `kashmir.mp4` and `ladakh.mp4`. The originals were 720×1280, so the 1080p exports are upscaled; upscaling improves display dimensions but cannot recover detail absent from the originals.

## Notes
- Browsers generally require background videos to start muted. Use the sound control after the page loads.
- The videos are intentionally set to `object-fit: cover`; the landscape exports are framed for wide desktop screens. Adjust `object-position` in `src/App.jsx` if needed.
- A soft two-tone bell chime is synthesized in the browser when the user clicks an interactive control; no external audio file is required.
- Replace the placeholder Sign In/About navigation with real routes when those pages are built.


## 4K video note
The supplied videos are exported at 3840×2160 (4K UHD), 30 FPS. The original footage was 720×1280, so these are upscaled for 4K display compatibility; upscaling does not restore detail absent from the source.

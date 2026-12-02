# SAARTHI — Travel discovery platform

A responsive React/Vite website foundation for Saarthi, with a cinematic homepage, user-supplied video media, an Express/MongoDB backend starter, and setup documentation.

## Included
- Cinematic full-screen Ladakh hero with original uploaded clip and original audio track; sound starts off and can be enabled by the visitor.
- Minimal navigation and bell-only sound on Login/Sign up navigation. The bell is generated locally; no background music or cloud/mist visual effects.
- Horizontal India destination carousel. Only the focused destination video plays; inactive cards pause.
- Emotion-led discovery grid, platform features, travel stories section, planner CTA and footer.
- Responsive desktop/mobile layout.
- Express API, MongoDB/Mongoose User and Destination models, registration/login endpoints, destination read endpoints and health check.
- `.env.example`, project docs and included user-provided video files.

## Run locally
Requirements: Node.js 20+, npm, and MongoDB (local or Atlas).

1. Copy `.env.example` to `apps/backend/.env` and set `MONGODB_URI` and a strong `JWT_SECRET`.
2. From the project root run `npm install`.
3. Run `npm run dev`.
4. Frontend: http://localhost:5173 — API: http://localhost:5000/api/health.

To build the frontend: `npm run build`.

## Media handling and quality notes
The source video files are included unchanged in `apps/frontend/public/media/`. The homepage hero uses the 30.9-second clip selected by the user. Most supplied source clips are portrait 720x1280; CSS rotates portrait video presentation by 90 degrees in landscape layouts instead of cropping or stretching the footage. Original source files remain intact. This package does not claim AI upscaling or native 4K/8K detail. Browser decoding and display resolution depend on the source file and device.

The user also supplied a snow-mountain wallpaper and two browser screenshots. The screenshot images show a course syllabus and are not used as Saarthi travel media. The wallpaper is not used in this build because its destination attribution is not established.

## Important implementation boundaries
This is a runnable website foundation, not a finished production marketplace. The homepage and interactions work locally. Authentication endpoints are starter APIs; the current UI modal is a placeholder and is not yet wired to those endpoints. Booking/payment, AI itinerary generation, map routing, creator uploads, chat, moderation, provider verification, reels publishing, notifications and production refresh-token/session flows require implementation and service credentials.

Before launch:
- Add request validation, email verification, refresh-token rotation with secure httpOnly cookies, password reset, RBAC middleware, audit logs and automated tests.
- Add signed media uploads to Cloudinary/S3; never store media binaries in MongoDB.
- Add moderation, consent and location privacy controls.
- Configure HTTPS, CORS allowlist, secrets, backups, monitoring and payment webhook verification.
- Confirm usage rights for all supplied media before publishing commercially.

## Four-unit Web Development syllabus coverage

See `docs/UNIT_MAPPING.md` and `docs/TESTING.md`. This build now includes working registration/login, refresh-token endpoint, current-user endpoint, protected itinerary CRUD, travel post CRUD/likes/comments, destination read APIs, and authenticated Socket.IO messaging with MongoDB persistence. It also includes MVC-style route/model separation, middleware, bcrypt, JWT, RBAC helper, MongoDB indexes and an EventEmitter utility.

The browser UI is wired for signup/login, creating a text travel post, saving a trip and logout. The full social API and realtime messaging can be exercised using the API/socket test guide. This is a functional academic MVP, not a finished commercial marketplace: maps/route optimization, actual AI provider integration, payment settlement, media uploads, admin CMS UI and end-to-end tests remain future work.

## Landscape video correction
The five portrait-sourced clips have now been physically rotated clockwise and re-encoded as 1280x720 landscape MP4s. Original unmodified portrait sources are retained in `apps/frontend/public/media-originals/`. The frontend no longer applies CSS rotation to the hero video. Two supplied landscape clips are kept as supplied. See `docs/MEDIA_CATALOG.md`.

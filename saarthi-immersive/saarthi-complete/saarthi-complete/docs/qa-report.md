# Saarthi integration QA report — 2026-12-03

## Scope
Integrated selected updates from `Saarthi-old-project-update-files.zip` into the existing React/Vite and Express/Mongoose project. Kept existing authentication, routes, API calls, data models, and database configuration. No `.env` file or MongoDB data was changed.

## Integrated updates

- Updated `hero-ladakh.mp4` from the patch archive. Its SHA-256 matches the archive payload. The ZIP's included media audit says it was physically rotated 180°, with AAC audio copied; this was accepted as the supplied repair record, not independently re-encoded or visually verified in this integration run.
- Updated the Ladakh media metadata to record the archive's orientation and audio-preservation claim.
- Strengthened shared video failure handling: offscreen videos are muted, failed videos reset sound state and hide the sound toggle, and rejected sound playback restores the muted state.
- Added destination share links with native share and clipboard fallback, Google Maps search actions, and per-attraction Maps links.
- Added a packing checklist to the planner. It supports custom items, completion toggles, progress and clearing completed entries, saved in this browser's local storage.
- Added responsive checklist and Maps-link styles.
- Added the ZIP's feature inventory and reconciled media documentation. Existing destination/route audit was retained.

## Verification

| Check | Result | Evidence / limits |
|---|---|---|
| Frontend production build | **PASS** | `npm run build` completed successfully in this workspace. |
| Backend JavaScript syntax | **PASS** | `node --check` passed across `apps/backend/src/**/*.js`. |
| Git diff whitespace check | **PASS** | `git diff --check` completed. |
| Hero file replacement | **PASS** | Workspace file SHA-256 matches the supplied ZIP's hero asset. |
| Other bundled video decode/orientation | **NOT TESTED** | No `ffmpeg`/`ffprobe` was available in this run. The imported audit reports sampled-frame checks for the ZIP contents. |
| Routes and destination interaction | **NOT TESTED** | Existing route source retained; a browser connected to the edited dev server was unavailable. |
| Sound control interaction / concurrent audio | **NOT TESTED** | Source changes reviewed; no live-browser interaction test on this workspace build. |
| Signup/login/logout, publishing/uploads, likes/comments/follows/saves | **NOT TESTED** | These require a live API and account session. Existing handlers/routes were preserved. |
| Itinerary editing and packing checklist persistence | **NOT TESTED** | Source integrated; no browser interaction test. Checklist persistence is browser-local, not account-synced. |
| MongoDB Atlas connectivity / data compatibility | **NOT TESTED** | No connection attempt was made, avoiding changes to the user's database. Existing Mongoose files/configuration were left untouched. |
| External Commons/Maps URLs | **NOT TESTED** | Still sources are network-dependent; Maps links are ordinary Google Maps search URLs, not an API integration. |
| Responsive layouts and browser console/network | **NOT TESTED** | No browser attached to the edited workspace build. |

## Limitations

The archive documents say its supplied hero video is upright and the original AAC audio was preserved. The workspace now uses that exact archived binary, but this run did not independently inspect decoded frames or audio tracks. Uploaded creator videos are not orientation-normalized by the existing backend. Authentication and MongoDB behavior remain unverified without a live environment. AI planning, bookings, payments, accommodation inventory, live guide availability and embedded Maps SDK functionality remain unconfigured/not implemented as live services.

## Live browser verification — 2026-12-03

A real Brave browser session was used against the existing configured app at `http://localhost:5173` and API at port 5000. The extra frontend launched on 5175 was stopped after it hit an existing-origin/CORS issue; no application source or `.env` changes were made during this verification. The API health response reported `database: connected` and `databaseName: saarthi`. No database reset or test content writes were performed. One temporary packing-list item was added to browser local storage to check persistence, confirmed after reload, then removed; original six checklist items remain.

| Check | Result | Evidence / limits |
|---|---|---|
| MongoDB Atlas connection to existing `saarthi` database | **PASS** | Existing API `/api/health` returned connected / `saarthi`; initial startup logs also confirmed the connection. |
| Homepage and Ladakh hero orientation | **PASS** | Hero footage and embedded LADAKH title appeared upright in Brave. See [homepage-session.jpg](qa-screenshots/homepage-session.jpg). |
| Video playback, sound controls, audio exclusivity | **PARTIAL** | Nepal, Gulmarg and Ladakh clips visibly played; toggling sound worked. Turning Ladakh sound on muted and paused the previously audible Gulmarg clip. Other videos, full playback duration, cropping in every viewport, and actual audio synchronization were not exhaustively measured. |
| Destination cards and dedicated pages | **PARTIAL** | Explore page rendered 15 destination entries; Ladakh card opened `/destinations/ladakh`, whose dedicated detail content rendered. All cards and all destination detail routes were not individually opened. See [explore-destinations.jpg](qa-screenshots/explore-destinations.jpg) and [ladakh-detail.jpg](qa-screenshots/ladakh-detail.jpg). |
| Destination sharing and Google Maps | **NOT TESTED** | Detail page visibly provides Share place, Open map and attraction Map links. Browser automation was stopped by the computer-use policy before those links could be activated. |
| Packing checklist local persistence | **PASS** | Added a temporary item, reloaded `/planner`, confirmed it remained, toggled it, then cleared it. Original list restored. |
| Signup, login, logout and session restoration | **PARTIAL** | Existing authenticated session survived refresh; logout succeeded. Signup submission and login with credentials were not completed. |
| Creator uploads, posts, likes, comments and saves | **NOT TESTED** | No content mutation was attempted. |
| Itinerary creation, editing and persistence | **NOT TESTED** | No itinerary write was made to the existing database. |
| Mobile, tablet and desktop layouts | **NOT TESTED** | Desktop browser layout only. No reliable device viewport emulation was used. |
| Browser console, failed requests and backend logs | **PARTIAL** | API health passed and configured-origin app rendered. Full console/network inspection was not available through the browser-control bridge. Launching a duplicate backend on port 5000 produced EADDRINUSE; the already-running API remained healthy. |
| Reproducible critical issues | **NONE FOUND** | No source fix was necessary based on observed behavior. No application files were changed for this browser pass. |

Computer Use stopped further browser interaction because it could not determine the current browser URL with sufficient confidence to enforce its policy. This is why some requested link and write-flow checks remain untested. The prior integration section above records build and source checks, but those are not evidence for the live browser checks in this section.

## Final QA continuation — 2026-12-03

| Feature | Result | Exact browser steps and observation |
|---|---|---|
| Ladakh Google Maps link | **PASS** | Opened `http://localhost:5173/destinations/ladakh`, scrolled to destination actions, clicked “Open map”; Brave navigated to Google Maps showing the Ladakh place page and map. |
| Destination sharing | **NOT TESTED** | Returned to the Ladakh detail page and attempted the “Share place” action. The computer-use policy stopped browser interaction because it could not confidently identify the current URL; no share result was observed. |
| Every destination card/detail/back navigation | **PARTIAL** | Existing recorded check only covered the Ladakh card/detail route. Explore listed 15 places; other cards and back navigation remain untested. |
| Remaining final functional QA phases | **NOT TESTED / PARTIAL as above** | No controlled account or persistent social/itinerary data was created. Browser bridge restrictions prevented completing these phases. See the prior live-browser table for individual scope and limits. |

No reproducible defect was observed in the flows exercised, so no application code was changed. The requested full functional QA is **incomplete**: authentication edge cases/token refresh, all destinations, sharing, exhaustive media checks, creator/social writes, itinerary writes, responsive viewport sizes, and full browser diagnostics remain unverified. The evidence supports a **limited controlled demo only** for the homepage, observed destination/media flows, API health, and local checklist behavior; it does not support a production-readiness claim.

## Urgent signup hang investigation — 2026-12-03

### Trace and finding

The signup UI sends `POST ${API_BASE}/api/auth/register` with the form's name, email and password JSON and `credentials: 'include'`. For a page hosted at `http://localhost:5173`, the source-configured default is `http://localhost:5000/api/auth/register`; a build-time `VITE_API_URL` can override that. The frontend previously awaited `fetch()` and then `response.json()` without any deadline. Its `finally` did reset loading, but only after the fetch and body read settled. Thus a connection/response that remained pending left the modal in its busy state indefinitely. The handler also relied only on the disabled button to prevent repeat submissions.

The backend registration route validates input, checks duplicate email (409), creates a user with `bcrypt.hash(password, 12)`, stores a hashed refresh token and returns 201 JSON with a public user and access token. The Mongoose model stores only `passwordHash` (`select:false`) and enforces a unique normalized email. The backend enables credentialed CORS for the configured client origin and explicitly allows `http://localhost:5173` in development; the refresh cookie is HTTP-only and SameSite=Lax. No backend code change was indicated by this trace.

### Reproduction limits and actual response

Starting the existing configured project started Vite on 5175 because 5173 and 5174 were occupied, but the API process failed before Express began listening. Backend logs reported: `MongoDB connection failed: Could not connect to any servers in your MongoDB Atlas cluster` and the Atlas IP allowlist explanation. A direct local check to `http://localhost:5000/api/health` and a password-free POST probe to `/api/auth/register` did not receive an HTTP response; curl to `127.0.0.1:5000` reported connection timed out. Therefore **no registration request reached the route in this run**; there is no observed HTTP status or response body to report. This confirms the current environment cannot perform signup, but it does not prove that Atlas connectivity caused the previously observed browser session's pending request.

The browser bridge again stopped interaction because it could not establish the current browser URL with enough confidence. I could not inspect a browser Network panel or submit signup in the browser. No password was logged or included in diagnostics. No test account was created and no database record was changed.

### Change and verification

Updated `apps/frontend/src/App.jsx` only. Authentication API calls now have a 15-second abort deadline that covers both fetch and response JSON parsing. Timeout and network failures produce visible messages; backend JSON validation/duplicate messages continue to pass through. Auth submission uses a ref lock against duplicate submissions, validates the expected success response, and always clears the lock and loading state in `finally`. The existing modal markup and styles are unchanged. The timeout is scoped to auth requests so unrelated API requests retain their prior behavior.

| Test | Result | Evidence |
|---|---|---|
| Auth submit try/catch/finally and duplicate guard | **PASS (source review)** | Confirmed lock before request and unconditional lock/loading reset in `finally`. |
| Auth request timeout and network error path | **PARTIAL** | 15-second timeout is implemented through fetch and response parsing. Browser interaction could not exercise the UI path. |
| Frontend production build | **PASS** | `npm run build` completed successfully after the change. |
| `git diff --check` | **PASS** | No whitespace errors. |
| Controlled successful signup | **NOT TESTED** | API never listened because Atlas connection failed before startup; no user created. |
| Duplicate email / invalid email / short password | **NOT TESTED** | No request reached the Express route. |
| Login after signup / session restoration for new account | **NOT TESTED** | No controlled account could be created. |
| Backend unavailable message in browser | **NOT TESTED** | Local request probe could not connect, but browser UI could not be exercised. |
| Existing MongoDB records and `.env` | **PRESERVED** | No record operation was performed; `.env` was not read or modified. |

**Root cause statement:** the reproduced code defect is an unbounded auth request wait, which explains how `busy` can remain true forever when the request or response body never settles. The immediate reproducible infrastructure blocker here is Atlas connection failure before API startup. The exact pending stage of the originally reported browser request and successful end-to-end registration remain unverified until the configured Atlas network access permits this backend to connect.

## Steller-inspired map integration — 2026-12-03

The brief named `Saarthi-steller-inspired-enhanced.zip`, but the archive was not present in the project, the attachment directory, `C:\Saarthi`, Downloads or Desktop. No source archive comparison/extraction could be performed; the requested features were implemented from the brief in the existing project. Authentication and backend/media files were left intact.

| Check | Result | Evidence / limits |
|---|---|---|
| Frontend production build | **PASS** | `npm run build -w apps/frontend` completed successfully after map integration. |
| Backend JavaScript syntax | **PASS** | `node --check` passed for all `apps/backend/src/**/*.js` files. |
| Git diff whitespace check | **PASS** | `git diff --check` reported no whitespace errors (Git emitted line-ending notices only). |
| Direct `/map` route, marker selection, filters, guide navigation and external Maps URLs | **NOT BROWSER-TESTED** | Routes and handlers are present; build confirms compilation only. |
| Authentication regression | **SOURCE PRESERVED; NOT LIVE-TESTED** | Existing 15-second auth timeout, duplicate-submit lock, response validation and handlers remain in `App.jsx`. |
| Responsive layouts and reduced motion | **SOURCE REVIEW ONLY** | Map breakpoints and reduced-motion rules are included; no device viewport was exercised. |

OpenStreetMap and Google Maps links require network access. Curated marker coordinates are approximate editorial locations, not navigation coordinates.

## Social travel platform foundation — 2026-12-04

The existing Saarthi application now includes social profiles and profile media, follow requests, traveller discovery, collaboration requests, group travel planning, trip suggestions/discussion, a backend-issued passport badge catalogue, destination visit verification, story/reel post types, follow-feed pagination and persistent highlights. The new frontend surfaces are integrated into the existing app; the map and previous auth timeout handling were retained. Implementation scope and known product gaps are listed in `docs/SOCIAL_TRAVEL_PLATFORM.md`.

| Check | Result | Evidence / limits |
|---|---|---|
| Frontend production build | **PASS** | `npm run build -w apps/frontend` completed; Vite transformed 1,587 modules. |
| Backend JavaScript syntax | **PASS** | `node --check` passed for every `apps/backend/src/**/*.js` file. |
| Git diff whitespace check | **PASS** | `git diff --check` returned 0; Git emitted line-ending notices only. |
| Auth timeout and duplicate-submit behavior | **PRESERVED; NOT LIVE-TESTED** | Existing auth implementation in `App.jsx` was preserved. |
| MongoDB persistence, indexes and authorization | **NOT LIVE-TESTED** | No controlled database was available; Atlas connection limits are recorded above. |
| Registration, follows, groups, story expiry, highlights and badge award workflows | **NOT END-TO-END TESTED** | Build and syntax checks do not establish runtime/API behavior. No account or record was created. |
| Responsive layouts / accessibility / mobile gestures | **SOURCE ONLY** | Responsive styles and controls are present; no browser/device viewport validation was performed. |
| `.env` and existing records | **PRESERVED** | No `.env` or live database was modified. |

This is not a production-readiness signoff. Remaining user-facing and operational gaps include story reactions/replies, a dedicated reels feed, follower/following list UI, evidence upload and admin review screens, and live workflow QA.

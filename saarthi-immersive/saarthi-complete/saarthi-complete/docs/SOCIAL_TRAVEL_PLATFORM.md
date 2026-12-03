# Social travel platform integration

## Included

The integration extends the existing React/Vite, Express and Mongoose application. It retains the existing JWT auth and upload flow, and adds profile visibility and profile media, followed-user story/feed APIs, persistent highlights, traveller discovery, collaboration requests, travel groups, group applications/invitations, shared suggestions, reports/blocks, a visit-verification workflow, and backend-issued passport badges.

The frontend exposes the tribe discovery page, profile passport and highlights, and a vertical story viewer. Public profile and passport responses omit private visit history. Public itinerary visibility is opt-in. Group visibility and membership status are checked by the API. Badge awards are unique per user/badge and are issued by backend verification or milestone logic.

## Persistence and API areas

New Mongoose records are defined in `apps/backend/src/models`: `TravelBadge`, `UserBadge`, `DestinationVisit`, `CollaborationRequest`, `TravelGroup`, `FollowRequest`, `CommunityReport`, `TripHighlight`, and `StoryView`. Existing `User`, `Post`, and `Media` models were extended without replacing their collections. Story expiry uses a MongoDB TTL index; highlighted stories are excluded from expiry.

Routes are mounted by the existing server under `/api`: `/passport`, `/community`, and `/highlights`; existing `/auth`, `/users`, `/posts`, `/itineraries`, and `/media` routes were extended. Passport visits begin pending and require an admin decision before a destination badge can be issued. The group Pack of Wolves award is tied to a completed group verification with the qualifying member checks; group creation alone does not award it.

## Current limits

This is a working foundation rather than feature parity with a mature social network. The current UI/API does not include story reactions or replies, a dedicated reels discovery feed, full follower/following list screens, media evidence attachment for visit claims, or administrator review pages. Story highlights can preserve selected stories, and story views are recorded; the full moderation and creator experience still needs product iteration. Existing destination data is used to seed badge entries where available; a hand-illustrated badge asset set is not included.

No data migration or `.env` change was made. New collections and indexes are created through normal Mongoose model initialization. Do not claim account-level or production database validation based on the source checks below.

## Verification

- `npm run build -w apps/frontend` — passed.
- `node --check` for every JavaScript file under `apps/backend/src` — passed.
- `git diff --check` — passed (Git reports line-ending conversion notices on modified files).
- No live API or browser workflow was run. The previously documented local environment could not connect to MongoDB Atlas, so writes, auth/session behavior, TTL operation, permissions against real records, and responsive behavior remain to be exercised in a controlled environment.

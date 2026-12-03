# Saarthi feature inventory

## Working in the current source
- Destination discovery with search, region and interest filters.
- Destination detail pages with popular places, travel notes, food, hidden gems and related stories.
- Save destinations to the signed-in traveller account.
- Experience guides and related destination discovery.
- Creator publishing for image/video posts (8 MB upload limit), likes, comments, saves, follows and sharing.
- User profile editing.
- Itinerary draft generation, stop additions/reordering/removal and saved itinerary management.
- Demo budget estimate with clear disclosure.
- Shared video player with per-video sound control and single-audio-owner coordination.
- Added destination sharing, Google Maps search links and a device-local packing checklist.
- Added a curated `/map` destination discovery page with approximate OpenStreetMap markers, destination/region/experience search, region filtering, Saarthi guide links, and Google Maps search/directions URLs.
- Added responsive map layouts, marker/selection transitions and reduced-motion handling.
- Added public/private traveller profiles with privacy-aware profile lookup, follow requests, profile photo and cover uploads using the existing media store, and public itinerary opt-in.
- Added paginated traveller discovery, collaboration requests, blocking/reporting, public/private travel groups, group applications/invitations, shared trip suggestions with votes/comments, and group discussion.
- Added a backend-managed travel badge catalogue and user awards, visit verification workflow, milestone awards, and a public passport view that omits visit history.
- Added posts, reels and 24-hour stories with follow-feed pagination, story views, and persistent story highlights. Stories marked as highlights are protected from expiry.
- Added responsive `/tribe` discovery, passport, highlights and story viewer interfaces while retaining the existing map and auth timeout behavior.

## Still demo/local-only or not integrated
- AI itinerary generation: currently deterministic/demo logic, not connected to an AI provider.
- Packing checklist: browser-local, not account-synced.
- Google Maps: opens external search links; no Maps SDK/API integration.
- Booking, payment, accommodation and guide availability: no live provider integration.
- Social travel features are implemented as the current product foundation, but are not yet a complete production social network: story reactions/replies, a dedicated cinematic reels feed, full follower/following list UI, admin review screens, evidence uploads for visit verification, and end-to-end browser workflow coverage remain outstanding.
- Complete 28-state/8-UT destination coverage: not present in the starter catalog.

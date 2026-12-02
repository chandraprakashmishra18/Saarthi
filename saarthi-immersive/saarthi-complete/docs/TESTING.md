# API smoke-test guide

Start MongoDB, copy `.env.example` to `apps/backend/.env`, set secrets and run `npm install` then `npm run dev`.

1. `GET http://localhost:5000/api/health` — expect `{ok:true,...}`.
2. `POST /api/auth/register` JSON `{ "name":"Test Traveler", "email":"traveler@example.com", "password":"Travel123!" }` — expect 201 and access token.
3. `GET /api/auth/me` with `Authorization: Bearer <accessToken>` — expect current user.
4. `POST /api/itineraries` with bearer token and JSON `{ "title":"Weekend in Rishikesh", "destination":"Rishikesh", "budget":8000 }` — expect saved itinerary.
5. `GET /api/itineraries` with bearer token — expect the saved itinerary.
6. `POST /api/posts` with bearer token and JSON `{ "caption":"First Saarthi travel note" }` — expect 201.
7. `GET /api/posts` — expect the post.
8. `POST /api/auth/refresh` with browser cookie — expect rotated access token.
9. `POST /api/auth/logout` — clears refresh session.
10. Socket.IO client: connect to `http://localhost:5000` with `auth:{token}`; emit `conversation:join` with a conversation id; emit `message:send` with `{conversationId,text}`; listen for `message:new`.

Use a fresh email for each registration test. Do not deploy with the development fallback secrets.

# API starter

## Health and identity
- `GET /api/health` — service and database status
- `POST /api/auth/register` — create account (`name`, `email`, `password`)
- `POST /api/auth/login` — authenticate (`email`, `password`)
- `POST /api/auth/refresh` — rotate refresh session cookie
- `POST /api/auth/logout` — revoke refresh session
- `GET /api/auth/me` — current user (Bearer access token)

## Discovery and content
- `GET /api/destinations` — published destinations; optional `state` and `emotion` query filters
- `GET /api/destinations/:slug` — published destination detail
- `POST /api/destinations` — admin-only create
- `PATCH /api/destinations/:id` — admin-only update
- `DELETE /api/destinations/:id` — admin-only delete
- `GET /api/posts` — latest posts
- `POST /api/posts` — authenticated create
- `POST /api/posts/:id/like` — authenticated like/unlike
- `POST /api/posts/:id/comments` — authenticated comment
- `DELETE /api/posts/:id` — author/admin delete

## Itineraries and messages
- `GET /api/itineraries` — authenticated list
- `POST /api/itineraries` — authenticated create
- `PATCH /api/itineraries/:id` — owner update
- `DELETE /api/itineraries/:id` — owner delete
- `GET /api/messages/:conversationId` — authenticated message history

Socket.IO uses an authenticated JWT handshake. Join a room with `conversation:join` and send `{conversationId,text}` with `message:send`; clients receive `message:new`.

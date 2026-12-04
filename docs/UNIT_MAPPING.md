# Four-unit syllabus implementation map

This project is designed to demonstrate the topics visible in the four supplied Web Development syllabus screenshots.

## Unit 1 — Backend foundations
- Node.js ES modules and modular project structure.
- Express runs on Node's HTTP server.
- JSON HTTP request/response handling and REST endpoint structure.
- Health endpoint at `GET /api/health`.
- API can be tested with Postman, Thunder Client or curl.

## Unit 2 — Express and MVC
- Routes are separated by domain (`auth`, `destinations`, `posts`, `itineraries`, `messages`).
- Mongoose models form the data layer; route handlers implement controller-level request/response logic.
- CRUD: register/login, create/read/delete posts, create/read/update/delete itineraries.
- Middleware: Helmet, CORS, JSON parser, cookie parser, Morgan, rate limiter, authentication and role authorization helper.
- REST status codes and error responses.

## Unit 3 — MongoDB and Mongoose
- MongoDB is the only database in this build; no SQL or Prisma.
- Mongoose schemas, required fields, enums, references, defaults, timestamps and validation.
- CRUD for users, destinations, posts, itineraries and messages.
- Indexes on email, destination name/slug, post chronology/location, itinerary owner and message conversation chronology.
- MongoDB aggregation can be added for admin analytics; no analytics aggregation UI is claimed in this version.

## Unit 4 — Security and realtime
- bcrypt password hashing.
- JWT access tokens (15 minutes) and refresh-token rotation (7 days) with httpOnly cookie and hashed refresh-token storage.
- Protected APIs and RBAC helper middleware.
- Socket.IO authenticated handshake, conversation rooms and persisted chat messages.
- EventEmitter utility available for in-process domain events.
- Production hardening still required: HTTPS, strong secrets, refresh-token reuse detection, CSRF strategy, email verification, password reset, admin provisioning and automated security tests.

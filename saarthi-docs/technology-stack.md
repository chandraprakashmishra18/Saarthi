# Technology Stack

## 1. Architecture overview

Saarthi follows a web application architecture with a React-based frontend, an Express/Node.js backend, and MongoDB Atlas for data persistence.

At a high level:

```text
User
  |
  v
React + Vite frontend
  |
  | HTTP/API requests
  v
Node.js + Express backend
  |
  | Mongoose
  v
MongoDB Atlas

Additional backend capabilities:
- JWT-based authentication
- Socket.IO for real-time communication
```

## 2. Frontend

### React.js

React is used to build the user interface using reusable components. It supports a component-based structure, making screens and interface elements easier to maintain and extend.

### Vite

Vite is used as the frontend development and build tool. It provides a fast development server and production build process.

### JavaScript and CSS

JavaScript handles application behaviour and interactions. CSS is used to style the interface and support responsive layouts.

## 3. Backend

### Node.js

Node.js provides the JavaScript runtime for server-side application logic.

### Express.js

Express is used to define API routes, process HTTP requests, apply middleware, and connect frontend operations to backend functionality.

## 4. Database

### MongoDB Atlas

MongoDB Atlas is the cloud-hosted database platform selected for Saarthi. It stores application data in a document-oriented format.

### Mongoose

Mongoose is used in the Node.js backend to define data models and interact with MongoDB through schemas and model operations.

## 5. Authentication and session management

### JSON Web Tokens (JWT)

JWT is used for token-based authentication. The project configuration includes separate access-token and refresh-token secrets.

- Access tokens are intended for authorising protected requests.
- Refresh tokens support obtaining a new access token without requiring the user to log in again, subject to the implemented session flow.

The exact token storage, expiry, rotation, and revocation behaviour should be verified against the submitted source code before describing it in detail.

## 6. Real-time communication

### Socket.IO

Socket.IO is included to support real-time, event-based communication between clients and the server. Describe only the real-time workflows that are actually implemented and demonstrable in the submitted version.

## 7. Development and version control

### Git and GitHub

Git is used for source-code version control, while GitHub hosts the repository and supports collaboration and code review.

## 8. Technology summary

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React.js | Component-based user interface |
| Frontend tooling | Vite | Development server and build tooling |
| Language | JavaScript | Frontend and backend application logic |
| Styling | CSS | Layout, visual design, responsiveness |
| Backend runtime | Node.js | Server-side JavaScript runtime |
| Backend framework | Express.js | APIs, routes, middleware |
| Database | MongoDB Atlas | Persistent application data |
| Data modelling | Mongoose | MongoDB schemas and models |
| Authentication | JWT | Token-based authentication |
| Real-time | Socket.IO | Event-based real-time communication |
| Version control | Git and GitHub | Source control and repository hosting |

## 9. Why this stack

The selected stack allows the frontend and backend to use JavaScript, supports a modular web application structure, and provides a document database suitable for evolving application data models. It also provides a foundation for adding more travel, community, and guide-related capabilities over time.

## 10. Accuracy note

This document describes the project's selected technology stack. It does not claim that every listed technology is used by every feature. Evaluators should verify actual package usage, API implementation, database models, authentication flows, and Socket.IO events in the source repository.

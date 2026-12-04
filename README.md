# SAARTHI — Find Your Way 🌍

<p align="center">
  <strong>Discover places. Experience stories. Find your tribe.</strong>
</p>

<p align="center">
  <a href="https://saarthi-frontend-three.vercel.app/">Live Website</a> •
  <a href="https://saarthi-backend-djoz.onrender.com/api/health">API Health</a>
</p>

---

## 🌄 About SAARTHI

**SAARTHI** is a story-driven social travel platform designed to transform how people discover, experience, and share destinations.

Traditional travel platforms primarily focus on destinations, hotels, and bookings. SAARTHI takes a different approach: it focuses on the **experiences, stories, culture, people, and hidden places behind every journey.**

Whether someone wants to explore mysterious locations, discover cultural heritage, find local guides, meet fellow travellers, or document their adventures, SAARTHI brings these experiences together in one platform.

Our vision is to make every journey more meaningful, social, and memorable.

## ✨ Key Features

### 1. Story-Driven Travel Discovery

* Explore destinations through immersive visual storytelling.
* Discover historical, cultural, religious, mysterious, adventurous, and lesser-known places.
* Experience destinations through cinematic media and travel narratives.
* Find inspiration beyond conventional tourist attractions.

### 2. Interactive Travel Map

* Explore destinations through an interactive map.
* Discover nearby attractions and points of interest.
* Explore locations by region and category.
* Access location information and external map directions.

### 3. Travel Community

* Create traveller profiles.
* Follow other travellers and explore their journeys.
* Discover people with similar travel interests.
* Connect with fellow explorers.

### 4. Stories and Reels

* Share travel experiences through photos and videos.
* Discover travel content from other creators.
* Explore short-form travel stories and reels.
* Build a visual collection of memorable journeys.

### 5. Find Your Tribe

* Discover solo travellers.
* Connect with people interested in similar destinations.
* Send collaboration requests.
* Explore opportunities to plan trips together.

### 6. Travel Passport and Achievement Badges

* Build a digital travel identity.
* Collect destination-based achievement badges.
* Celebrate travel milestones.
* Unlock community achievements such as the **Pack of Wolves** badge for group adventures.

### 7. Trip Planning

* Organize travel itineraries.
* Keep track of planned activities.
* Use packing checklists.
* Save destinations and travel inspiration.

### 8. Local Experiences

* Discover local experiences and attractions.
* Explore opportunities to connect with local guides.
* Find experiences that help travellers understand the destination beyond its popular landmarks.

---

## 🛠️ Technology Stack

| Layer                   | Technologies                         |
| ----------------------- | ------------------------------------ |
| Frontend                | React.js, Vite, JavaScript           |
| Styling                 | CSS                                  |
| Backend                 | Node.js, Express.js                  |
| Database                | MongoDB Atlas                        |
| ODM                     | Mongoose                             |
| Authentication          | JWT Access Tokens and Refresh Tokens |
| Real-time Communication | Socket.IO                            |
| Security                | Helmet, CORS, Rate Limiting          |
| API Logging             | Morgan                               |
| Deployment — Frontend   | Vercel                               |
| Deployment — Backend    | Render                               |
| Version Control         | Git and GitHub                       |

---

## 🏗️ Architecture

SAARTHI follows a frontend-backend architecture.

```text
                 ┌──────────────────────┐
                 │      TRAVELLER       │
                 └──────────┬───────────┘
                            │
                            ▼
                 ┌──────────────────────┐
                 │   React + Vite       │
                 │      Frontend        │
                 └──────────┬───────────┘
                            │
                       REST API
                            │
                 ┌──────────▼───────────┐
                 │   Node.js + Express  │
                 │       Backend       │
                 └──────────┬───────────┘
                            │
                ┌───────────┴───────────┐
                ▼                       ▼
       ┌────────────────┐      ┌────────────────┐
       │ MongoDB Atlas  │      │   Socket.IO    │
       │    Database    │      │ Real-time      │
       └────────────────┘      │ Communication  │
                               └────────────────┘
```

### Project Structure

```text
saarthi-travel-platform/
│
├── apps/
│   ├── frontend/
│   │   ├── public/
│   │   │   └── media/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   ├── assets/
│   │   │   ├── styles/
│   │   │   └── ...
│   │   ├── package.json
│   │   └── vercel.json
│   │
│   └── backend/
│       ├── src/
│       │   ├── routes/
│       │   ├── models/
│       │   ├── controllers/
│       │   ├── middleware/
│       │   ├── config/
│       │   └── server.js
│       └── package.json
│
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

*The structure above represents the main application organization; individual files and folders may evolve as the project develops.*

---

## 🚀 Getting Started

Follow these instructions to run SAARTHI locally.

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* Git
* MongoDB Atlas account or an accessible MongoDB database

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd saarthi-travel-platform
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure Environment Variables

Create a `.env` file inside `apps/backend/`.

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_token_secret
JWT_REFRESH_SECRET=your_refresh_token_secret

CLIENT_ORIGINS=http://localhost:5173
```

Create a `.env` file inside `apps/frontend/`.

```env
VITE_API_URL=http://localhost:5000
```

**Important:** Never commit `.env` files, database credentials, or JWT secrets to GitHub.

### 4. Run the Application

From the repository root:

```bash
npm run dev
```

The application runs with the frontend and backend development servers.

Typical local addresses:

* Frontend: `http://localhost:5173`
* Backend: `http://localhost:5000`
* API Health: `http://localhost:5000/api/health`

### 5. Build for Production

```bash
npm run build
```

The frontend production build is generated in:

```text
apps/frontend/dist/
```

---

## 🌐 Live Deployment

SAARTHI is deployed using Vercel and Render.

| Component    | Deployment                                                         |
| ------------ | ------------------------------------------------------------------ |
| Frontend     | [SAARTHI Website](https://saarthi-frontend-three.vercel.app/)      |
| Backend      | [Render API](https://saarthi-backend-djoz.onrender.com)            |
| Health Check | [API Status](https://saarthi-backend-djoz.onrender.com/api/health) |
| Database     | MongoDB Atlas                                                      |

### Deployment Configuration

**Frontend — Vercel**

* Framework: Vite
* Build command: `npm run build`
* Output directory: `apps/frontend/dist`
* Environment variable: `VITE_API_URL`

**Backend — Render**

* Runtime: Node.js
* Start command: `npm run start -w @saarthi/backend`
* Environment variables:

  * `MONGODB_URI`
  * `JWT_ACCESS_SECRET`
  * `JWT_REFRESH_SECRET`
  * `CLIENT_ORIGINS`
  * `NODE_ENV`

---

## 🔐 Security

SAARTHI incorporates backend security practices including:

* JWT-based authentication.
* Access and refresh token architecture.
* Password handling through the authentication implementation.
* CORS configuration.
* HTTP security headers using Helmet.
* API rate limiting.
* Environment-based configuration.
* MongoDB Atlas for managed database hosting.

---

## 🗺️ Our Vision

We believe travel should be more than reaching a destination.

It should be about discovering the story behind a place, meeting people who share your curiosity, experiencing local culture, and creating memories worth sharing.

SAARTHI aims to bring discovery, storytelling, community, and trip planning together in one connected travel ecosystem.

**Don't just visit places. Experience their stories.**

---

## 🤝 Contributing

Contributions, ideas, and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

---

## 👨‍💻 Project

**SAARTHI — Find Your Way**

Built with the vision of making travel more immersive, connected, and experience-driven.

<p align="center">
  <strong>Explore. Connect. Experience. Repeat.</strong>
</p>

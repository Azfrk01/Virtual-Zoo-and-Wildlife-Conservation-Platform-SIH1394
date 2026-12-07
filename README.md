# WildSphere — Virtual Zoo & Wildlife Conservation Platform

**Academic project:** SIH1394 · Virtual Zoo

WildSphere is a full-stack wildlife education and conservation platform. It brings together an animal catalogue, habitat learning, conservation information, species research, an AI wildlife assistant, interactive learning, user profiles and an immersive zoo experience.

## Live project

| Resource | Link |
|---|---|
| **Live website** | https://wilderness-wildlife-platform.onrender.com/index.html |
| Immersive Zoo | https://wilderness-wildlife-platform.onrender.com/immersive-zoo.html |
| Animal Explorer | https://wilderness-wildlife-platform.onrender.com/explorer.html |
| Habitats | https://wilderness-wildlife-platform.onrender.com/habitats.html |
| Learning Centre | https://wilderness-wildlife-platform.onrender.com/learning.html |
| Conservation Hub | https://wilderness-wildlife-platform.onrender.com/conservation.html |
| Lost / Extinct Species | https://wilderness-wildlife-platform.onrender.com/extinct.html |
| Account | https://wilderness-wildlife-platform.onrender.com/account.html |
| User Profile (login required) | https://wilderness-wildlife-platform.onrender.com/profile.html |
| Admin Portal (admin role required) | https://wilderness-wildlife-platform.onrender.com/admin.html |
| Admin Content (admin role required) | https://wilderness-wildlife-platform.onrender.com/admin-content.html |
| Admin Users (admin role required) | https://wilderness-wildlife-platform.onrender.com/admin-users.html |
| GitHub repository | https://github.com/Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394 |

The frontend is hosted on Render. It communicates with the ASP.NET Core API hosted at `https://virtual-zoo-and-wildlife-conservation.onrender.com`. Application data is stored in MongoDB Atlas.

## Main features

### 1. Animal Explorer
- Browse the animal catalogue with search, category, habitat, region, diet and conservation-status filters.
- Sort and paginate catalogue results.
- Open detailed animal profiles with scientific name, description, habitat, range, behaviour, adaptations, lifespan, size, weight, threats, conservation actions and interesting facts where data is available.
- Compare up to three catalogue animals side by side.
- View an Animal of the Day and related species.
- Explore taxonomy from kingdom to species using GBIF name matching.
- View GBIF occurrence records on a species distribution map.
- View IUCN Red List population-trend assessments when the species and API access are available.

**Data interpretation:** GBIF occurrence points represent recorded observations/specimen records. They are not a complete range map, a population count or proof that a species is currently present at every point. The IUCN panel reports the trend/category in available assessments; it does not calculate a numeric population estimate.

### 2. Habitats and ecosystems
- Browse habitat and ecosystem profiles.
- View habitat descriptions, climate, location, associated animals, threats and conservation actions.
- Save and remove habitats from an authenticated user profile.

### 3. Immersive Zoo
- Explore a Pannellum-based 360-degree panorama viewer with scene navigation, zoom, reset and fullscreen controls.
- Follow a guided habitat tour with automatic scene changes, pause/resume and manual navigation.
- Use educational panorama hotspots and browse animal cards loaded from the WildSphere catalogue.
- Search wildlife taxonomy using iNaturalist and GBIF.
- Search for zoos and wildlife parks using OpenStreetMap-based services.
- Open Google Maps Street View where a Maps Embed API key and suitable imagery coverage are available.
- View selected embedded animal 360/video experiences where the external video is available.

**Experience limitation:** The seven main panorama waypoints are landscape/habitat panoramas, not verified 360-degree recordings of individual animal enclosures. Street View coverage depends on Google imagery and may not show zoo interiors. This is a panorama-led web experience, not a full VR application.

### 4. Lost and Extinct Species
- Browse extinct/lost species information.
- Read extinction context and historical timeline entries.
- Filter the catalogue by search term, extinction period and primary cause.

### 5. Conservation Hub
- Explore conservation threats and species-focused conservation information.
- View a dashboard based on animal records stored in the WildSphere catalogue.
- Use Country Biodiversity Intelligence to retrieve GBIF occurrence-record summaries by two-letter ISO country code.
- Review indexed occurrence facets such as species, record basis and IUCN categories when supplied by GBIF.

**Data interpretation:** Country totals are indexed GBIF occurrence records, not a complete national species inventory, population estimates or official national IUCN assessments. IUCN categories shown in the country summary are only those supplied with the indexed occurrence records.

### 6. Learning Centre and gamification
- Browse educational wildlife topics and learning resources/videos.
- Take tracked quizzes with up to 20 questions in the learning flow.
- Complete a Daily Wildlife Challenge.
- Earn XP for quiz and daily-challenge participation; correct daily-challenge answers receive the higher reward.
- Track total XP, level, current and longest learning streak, quiz history and achievements.
- View the XP leaderboard.
- Learning progress, quiz attempts and challenge completions are stored through the backend for authenticated users.

### 7. AI Wildlife Assistant
- Gemini-powered conversational wildlife assistant; responses are generated by the backend integration rather than a fixed preset-response list.
- Supports wildlife, animal-fact, conservation, emergency and education modes.
- Uses recent conversation turns for follow-up context during the chat session.
- Can answer general wildlife questions beyond the animals stored in the WildSphere catalogue.
- Uses selected catalogue records as additional context for WildSphere-specific questions.
- Supports image-based animal identification for JPG, PNG and WebP uploads (maximum 4 MB).
- Supports the `/research <species name>` command to retrieve iNaturalist taxonomy and GBIF species/occurrence information.
- Formats responses with headings, lists and emphasis.
- Admin analytics report successful chatbot and image-identification usage metadata; they do not store chat prompts or uploaded images.

**Research caution:** AI-generated information may be incomplete or outdated. Taxonomy matches and GBIF occurrences are not population estimates. Verify scientific and conservation claims against current primary sources before using them for research or decision-making.

### 8. Accounts and user profile
- Register, log in and log out using JWT authentication.
- Update profile details and change password.
- Save/unsave favourite animals and habitats.
- Review quiz history, learning progress and achievements.
- View recently opened animals. Recently viewed history is stored in the current browser's local storage; it is not synchronized between devices.

### 9. Admin portal
Admin-only pages provide:
- User list, role management and account activation/deactivation.
- Animal catalogue management.
- Habitat creation, editing and deletion. A habitat linked to animal records cannot be deleted until those references are resolved.
- Quiz question creation and editing; deactivation preserves historical quiz attempts.
- Overview statistics and database health information.
- Quiz analytics and 30-day chatbot usage analytics.
- Read-only content exports: full JSON backup (animals, habitats and quiz questions) and separate CSV exports for each dataset.

The content export excludes user accounts and private user information. Administrative endpoints require an authorized Admin role.

## Technology stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | HTML5 | Page structure |
| Frontend | CSS3 | Responsive layout and visual styling |
| Frontend | Vanilla JavaScript | UI interactions and API communication |
| Frontend | Tailwind CSS 4 | Utility styling and generated stylesheet |
| Backend | C# / ASP.NET Core Web API | REST API and application logic |
| Runtime | .NET 10 (`net10.0`) | Backend target framework |
| Database | MongoDB Atlas | Persistent application data |
| Database driver | MongoDB.Driver 3.14.1 | MongoDB access |
| Authentication | JWT Bearer 10.0.15 | Authenticated API requests |
| Password security | BCrypt.Net-Next 4.2.0 | Password hashing |
| AI | Google Gemini Developer API | Chat responses and image identification |
| Panorama | Pannellum | 360-degree panorama rendering |
| Wildlife data | iNaturalist API | Taxonomy and observation lookups |
| Wildlife data | GBIF API | Species matching and occurrence records |
| Conservation data | IUCN Red List API v4 | Assessment and population-trend information |
| Media | Wikimedia Commons | Image/media discovery integration |
| Maps | Google Maps Embed / Street View | Location and imagery embeds, where configured |
| Map discovery | OpenStreetMap, Nominatim and Overpass | Zoo/location search |
| Hosting | Render | Frontend and backend deployment |
| Source control | Git and GitHub | Version control and repository hosting |

The frontend is a static HTML/CSS/JavaScript application. It does not use React, Angular, Vue or a Node.js backend. Node/npm are used for frontend audit and Tailwind CSS build tooling.

## Architecture

```text
Browser
  |
  | HTML / CSS / JavaScript
  v
WildSphere frontend (Render static site)
  |
  | HTTPS REST requests; JWT for protected routes
  v
ASP.NET Core Web API (.NET 10, Render)
  |             |                |
  |             |                +--> Google Gemini API
  |             +-------------------> iNaturalist / GBIF / IUCN / Wikimedia
  v
MongoDB Atlas
```

## Repository structure

```text
.
├── frontend/
│   ├── index.html
│   ├── account.html
│   ├── explorer.html
│   ├── habitats.html
│   ├── immersive-zoo.html
│   ├── extinct.html
│   ├── conservation.html
│   ├── learning.html
│   ├── profile.html
│   ├── admin.html
│   ├── admin-users.html
│   ├── admin-content.html
│   ├── assets/
│   ├── src/
│   │   ├── api.js
│   │   ├── config.js
│   │   ├── wildlife-chatbot.js
│   │   └── page-specific scripts and styles
│   ├── tests/audit.js
│   └── package.json
└── backend/
    └── VirtualZoo.API/
        ├── Controllers/
        ├── Models/
        ├── Services/
        ├── Data/
        ├── Configuration/
        ├── Dockerfile
        └── VirtualZoo.API.csproj
```

## Backend API overview

All routes are under `/api`.

| Area | Main routes | Purpose |
|---|---|---|
| Animals | `GET /animals`, `GET /animals/featured`, `GET /animals/extinct`, `GET /animals/{id}` | Catalogue, featured, extinct and detail data |
| Authentication | `POST /auth/register`, `POST /auth/login`, `GET /auth/me`, `PUT /auth/profile`, `PUT /auth/change-password` | Accounts and profile |
| Favorites | `GET /favorites`, `POST /favorites/{animalId}`, `DELETE /favorites/{animalId}` | Saved animals |
| Habitats | `GET /habitats`, `GET /habitats/{id}`, `GET /habitats/{id}/animals` | Habitat catalogue |
| Saved habitats | `GET /saved-habitats`, `POST /saved-habitats`, `DELETE /saved-habitats/{habitatName}` | User habitat collection |
| Learning | `/learning/videos`, `/learning/questions`, `/learning/attempts`, `/learning/progress`, `/learning/leaderboard`, `/learning/daily-challenge`, `/learning/results` | Learning, quiz and gamification |
| Chatbot | `POST /chatbot/chat`, `POST /chatbot/identify` | AI chat and image identification |
| Conservation | `GET /conservation/overview` | WildSphere catalogue conservation summary |
| Wildlife data | `/wildlife/inat-search`, `/wildlife/inat-observations`, `/wildlife/gbif-search`, `/wildlife/gbif-occurrences`, `/wildlife/research`, `/wildlife/population-trend`, `/wildlife/country-biodiversity`, `/wildlife/commons-images` | External wildlife and biodiversity lookups |
| Admin | `/admin/users`, `/admin/animals`, `/admin/overview`, `/admin/health`, `/admin/habitats`, `/admin/quiz-questions`, `/admin/quiz-analytics`, `/admin/chatbot-analytics` | Role-protected administration and reporting |

For exact HTTP methods, query parameters, request bodies and response schemas, see the corresponding controller in `backend/VirtualZoo.API/Controllers/`.

## Database collections

MongoDB database: `WildSphereDB` (configurable).

| Collection | Stored information |
|---|---|
| `Animals` | Animal/species catalogue |
| `Habitats` | Habitat and ecosystem records |
| `Users` | Accounts, roles and profile data |
| `Favorites` | User-saved animals |
| `SavedHabitats` | User-saved habitats |
| `QuizQuestions` | Quiz question bank |
| `QuizResults` | Quiz results/history |
| `QuizAttempts` | Tracked quiz attempts |
| `GamificationProfiles` | XP, levels, streaks and achievements |
| `DailyChallengeCompletions` | Daily challenge reward/completion records |
| `EducationalVideos` | Learning video metadata |
| `ChatbotUsageEvents` | Limited chatbot feature/mode and duration analytics |

The startup seeder inserts starter content without overwriting existing animal and quiz records. Admin-edited or deactivated quiz content is therefore not reset by the normal seed-on-startup process.

## Local setup

### Requirements
- Git
- .NET SDK 10
- Node.js and npm (for frontend audit and Tailwind build)
- MongoDB Atlas cluster or compatible MongoDB instance
- A browser and a local static web server

### 1. Clone the repository

```bash
git clone https://github.com/Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394.git
cd Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394
```

### 2. Configure backend secrets

Set the following environment variables for the backend. Use your own values; never commit secrets.

```text
MongoDB__ConnectionString=<your-mongodb-connection-string>
MongoDB__DatabaseName=WildSphereDB
JWT__Key=<long-random-secret>
JWT__Issuer=WildSphereAPI
JWT__Audience=WildSphereUsers
GEMINI_API_KEY=<your-gemini-api-key>
IUCN__ApiKey=<your-iucn-api-token>
GOOGLE_MAPS_EMBED_API_KEY=<your-restricted-maps-embed-key>
```

- MongoDB connection string and JWT key are required for backend startup.
- Gemini key enables AI chat and image identification.
- IUCN token enables population-trend lookups.
- Google Maps Embed key is optional and enables the Street View embed where supported.
- Configure secrets in your local environment or Render service settings. Do not place them in frontend code or source control.

### 3. Run the backend

```bash
cd backend/VirtualZoo.API
dotnet restore
dotnet run
```

The checked-in `frontend/src/config.js` points to the deployed API. For local development, temporarily change `window.WILDSphere_API_URL` to `http://localhost:5065` (or remove that override to use the local fallback in `api.js`). Restore the production URL before committing. If your backend uses another port, update the local API configuration accordingly.

### 4. Build and serve the frontend

```bash
cd frontend
npm install
npm run build
```

The build runs the source audit and generates the Tailwind stylesheet. Serve the `frontend` directory over HTTP using VS Code Live Server or another static web server; do not open the HTML files directly with a `file://` URL. Open the local server address in your browser.

## Security and operational notes

- JWT authentication protects user-specific and admin operations.
- Passwords are hashed with BCrypt.
- Admin controllers require the Admin role.
- Rate limits are configured for authentication (10 requests/minute), AI chat (20 requests/minute) and AI image identification (5 requests/10 minutes), partitioned by the client address visible to the application.
- Selected external lookup results use in-memory caching.
- Keep MongoDB, JWT, Gemini, IUCN and Google Maps credentials in backend environment variables/secrets.
- Restrict Google Maps keys to the required API and trusted referrers.
- Never publish API keys, database connection strings, JWT signing secrets or private user data.

## Verification

Run the frontend source audit and build:

```bash
cd frontend
npm test
npm run build
```

The audit checks frontend JavaScript syntax, local HTML script references, duplicate HTML IDs and prohibited control characters. It is a source-integrity check, not a substitute for browser-based functional, accessibility, security or cross-device testing.

## External services and attribution

WildSphere integrates with services including Google Gemini, iNaturalist, GBIF, IUCN Red List, Wikimedia Commons, Google Maps Platform, OpenStreetMap services and Pannellum. Their availability, quotas, coverage, terms and data may change.

Images, videos, maps and datasets can have separate licensing and attribution requirements. Check the individual asset/provider terms before reuse. A GBIF or iNaturalist record should be interpreted according to the source's own metadata and limitations.

## Current limitations

- External APIs can be unavailable, rate-limited or return incomplete data.
- IUCN population-trend data is an assessment trend, not a numeric population count.
- GBIF occurrence records are not population counts or complete distribution boundaries.
- Google Street View does not guarantee access to zoo interiors or animal enclosures.
- The primary immersive scenes are landscape panoramas; the project does not claim a complete animal-enclosure VR experience.
- Recently viewed animal history is browser-local and does not sync across devices.
- AI responses are generated and should be checked against authoritative sources for academic or conservation use.

---

**Project repository:** [Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394](https://github.com/Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394)  
**Live application:** [WildSphere](https://wilderness-wildlife-platform.onrender.com/index.html)

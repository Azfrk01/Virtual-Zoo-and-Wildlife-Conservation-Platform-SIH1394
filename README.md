# WildSphere — Virtual Zoo & Wildlife Conservation Platform

**SIH1394 | Virtual Zoo**

WildSphere is an educational virtual-zoo web application that combines animal exploration, habitat/ecosystem learning, conservation awareness, quizzes, user profiles, external wildlife data lookups, and immersive panorama/location experiences. It is built as a full-stack academic project.

## Live links
- Home: https://wilderness-wildlife-platform.onrender.com/index.html
- Immersive Zoo: https://wilderness-wildlife-platform.onrender.com/immersive-zoo.html
- Animal Explorer: https://wilderness-wildlife-platform.onrender.com/explorer.html
- Habitats: https://wilderness-wildlife-platform.onrender.com/habitats.html
- Learning: https://wilderness-wildlife-platform.onrender.com/learning.html
- Conservation: https://wilderness-wildlife-platform.onrender.com/conservation.html
- Repository: https://github.com/Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394

## Project goals
- Make wildlife learning accessible and interactive.
- Present animal facts and habitat/ecosystem information.
- Encourage conservation awareness and biodiversity learning.
- Provide quizzes, saved content and user accounts.
- Offer immersive panorama and location exploration where imagery/API coverage supports it.

## Features
### Animal Explorer
Browse/search animal records. Animal profiles contain names (including scientific names), habitat, geographic region, diet, conservation status, descriptions, facts, and image references.

### Habitats
Explore habitat/ecosystem descriptions and representative species. Users can save habitat entries to their profiles when authenticated.

### Immersive Zoo
Pannellum-based panorama experience, scene navigation and viewer controls. Location/zoo discovery and Google Maps Street View embedding are available where API configuration and imagery coverage permit. Street View does **not** guarantee interior animal enclosure photospheres.

### Wildlife data lookup
Backend integrations provide lookup routes for iNaturalist species/taxa/observations, GBIF species/occurrences, and Wikimedia Commons media search. Third-party availability, data quality, attribution and licensing vary.

### Learning & Conservation
Educational topics, learning media and quiz content; conservation awareness and extinct/lost-species learning pages.

### Accounts, Profile & Admin
Registration/login, JWT authenticated requests, user profile and saved content; administrative user management is intended to be role protected.

### AI Wildlife Assistant (Gemini)
WildSphere includes a real AI-powered wildlife assistant, not a fixed list of predefined replies. The chat interface sends the conversation to the ASP.NET Core backend, which securely calls the Google Gemini API and returns a generated answer.

**What it can do**
- Answer general wildlife questions about animals, species, habitats, biodiversity, animal behaviour, ecosystems, conservation, endangered species and extinction—even when a species is not present in the WildSphere database.
- Provide scientific explanations and approximate population estimates where reliable information is available, while explaining uncertainty and distinguishing species from subspecies.
- Answer questions about navigating and using WildSphere.
- Use recent conversation turns to support follow-up questions within the chat session.
- Respond in accessible English or Hinglish, matching the visitor's language where practical.
- Use the live WildSphere animal catalogue as additional context for questions specifically about animals listed on the platform.

**Important knowledge distinction:** Gemini's general wildlife knowledge is not restricted to the website catalogue. The catalogue is used as supplementary, installation-specific context; it is not the assistant's complete knowledge base. The assistant does not have guaranteed live wildlife research or real-time population monitoring, so estimates may be approximate or outdated and should be checked against current scientific/conservation sources for research use.

**Request flow:** Chat UI (`frontend/src/wildlife-chatbot.js`) → `POST /api/chatbot/chat` → `ChatbotController` → `GeminiChatService` → Google Gemini API → generated reply. The backend adds a limited selection of animal catalogue records as context. The Gemini API key is stored only as a backend environment variable and must never be placed in frontend code or committed to GitHub.

**Model:** `gemini-3.5-flash-lite` via the Gemini Developer API. Model availability, quotas, rate limits and free-tier eligibility are controlled by Google and may change.

## Technology Stack — what and how it is used

| Technology | Use |
|---|---|
| HTML5 | Structure and content of individual web pages |
| CSS3 | Layout, responsive styling, design, effects and visual components |
| Vanilla JavaScript | Frontend event handling, UI rendering, form behavior and API requests |
| Tailwind CSS | Utility-based styling in frontend markup |
| C# | Backend application code, models, controllers and services |
| ASP.NET Core Web API | REST endpoints for application data, accounts and operations |
| .NET 10 (`net10.0`) | Backend runtime/target framework |
| MongoDB Atlas | Hosted NoSQL document database |
| MongoDB.Driver 3.14.1 | C# connection and CRUD operations for MongoDB |
| JWT Bearer (10.0.15) | Authentication token validation |
| BCrypt.Net-Next 4.2.0 | Password hashing |
| ASP.NET Core Memory Cache | Cache selected API lookup results |
| HttpClient | Server-side HTTP requests to wildlife services |
| Microsoft.AspNetCore.OpenApi 10.0.15 | OpenAPI support |
| Pannellum | Interactive 360-degree panorama viewer |
| Google Maps Embed / Street View | Map/panorama embed integration (API key and coverage required) |
| iNaturalist API | Taxon/species and observation lookups |
| GBIF API | Biodiversity taxonomic and occurrence lookup |
| Wikimedia Commons | Media/image discovery |
| Render | Frontend/backend hosting and deployment |
| Git, GitHub | Version control and source hosting |

**Frontend framework:** This is a static HTML/CSS/JavaScript frontend, not React, Angular or Vue. There is no frontend npm build step in the current project.

## Architecture overview
```mermaid
flowchart TD
 Browser --> Frontend[HTML / CSS / JavaScript]
 Frontend -->|REST JSON; JWT for authenticated calls| API[ASP.NET Core Web API]
 API --> DB[(MongoDB Atlas)]
 API --> Gemini[Google Gemini API]
 API --> iNat[iNaturalist]
 API --> GBIF[GBIF]
 API --> Commons[Wikimedia Commons]
 API --> Gemini[Google Gemini API - AI Wildlife Assistant]
 Frontend --> Maps[Google Maps Embed / Street View]
 Frontend --> Pannellum[Pannellum panorama viewer]
 Frontend --> Render[Render hosting]
```

## Frontend pages
| File | Description |
|---|---|
| `frontend/index.html` | Home/landing |
| `frontend/account.html` | Register and login |
| `frontend/explorer.html` | Animal Explorer |
| `frontend/habitats.html` | Habitat/ecosystem exploration |
| `frontend/learning.html` | Learning topics and quiz |
| `frontend/extinct.html` | Extinct/lost species |
| `frontend/conservation.html` | Conservation awareness |
| `frontend/profile.html` | Profile and saved items |
| `frontend/admin.html` | Admin portal |
| `frontend/admin-users.html` | Admin user management |
| `frontend/immersive-zoo.html` | Panorama and zoo/location viewer |

Common scripts in `frontend/src/`:
- `config.js`: production API URL configuration.
- `api.js`: API helper, token/user storage, authentication helpers and wildlife lookup wrappers.
- `auth-guard.js`: authentication/page guard.
- `profile-nav.js`: navigation/profile state.
- `wildlife-chatbot.js`: AI wildlife chat interface; sends conversation messages to the backend chatbot endpoint.
- Page scripts such as `explorer.js`, `habitats.js`, `learning.js`, `immersive-zoo.js`: page-specific behavior.
- CSS files: shared and page-specific styles.

## Backend structure
Project: `backend/VirtualZoo.API/`
- `Controllers/`: HTTP routes and controller actions.
- `Models/`: data models.
- `Services/`: application, database, authentication, external integrations and `GeminiChatService` for AI-generated wildlife responses.
- `Controllers/ChatbotController.cs`: validates chat requests, adds WildSphere animal catalogue context and returns Gemini-generated replies.
- `Data/`: database context and seeding.
- `Configuration/`: configuration models.
- `Program.cs`: service registration, middleware, authentication, CORS and application startup.

### NuGet dependencies
| Package | Version | Purpose |
|---|---|---|
| BCrypt.Net-Next | 4.2.0 | Hash passwords |
| Microsoft.AspNetCore.Authentication.JwtBearer | 10.0.15 | JWT auth middleware |
| Microsoft.AspNetCore.OpenApi | 10.0.15 | OpenAPI |
| MongoDB.Driver | 3.14.1 | MongoDB access |

## Database
MongoDB Atlas stores data as collections/documents. Core model/collection categories include:
- Animals — species profiles.
- Habitats — ecosystem content.
- Users — accounts, profile and roles.
- Favorites — saved animal items.
- Saved Habitats — user saved habitats.
- Quiz Questions — quiz content.
- Quiz Results — attempts/results.
- Educational Videos — learning resource metadata.

The `MongoDbSeeder` seeds starter animal, habitat, quiz and educational-video records at startup. Refer to backend models and services for precise schemas and behavior.

## External data sources
- **iNaturalist:** taxon/species and observation data; follow provider API and attribution guidance.
- **GBIF:** taxonomy and occurrence records; cite datasets/records as applicable.
- **Wikimedia Commons:** image/media search; each file has its own license and attribution requirements.
- **Google Maps Platform:** Maps Embed/Street View; enable the required API and restrict the key. Coverage is uneven and enclosure imagery is not assured.
- **Pannellum:** renders panorama images; ordinary photos are not spherical 360 assets.

## Authentication and security
- API login/register uses JWT tokens.
- Frontend API helper stores token/user in browser local storage and sends Bearer tokens when present.
- BCrypt is used for password hashing.
- Administrative capabilities should be restricted by role and authorization.
- MongoDB connection details and JWT signing key must be configured as secrets/environment variables.
- Restrict Google API keys to APIs and HTTP referrers. Rotate keys that have been exposed.
- Review production CORS settings and restrict origins to trusted frontend domains.
- Never commit credentials, API keys, JWT secrets or database connection strings.

## Repository overview
```
.
├── frontend/                 # static website
│   ├── *.html                # pages
│   ├── src/                  # scripts, styles, API client
│   └── assets/               # local assets/media
└── backend/
    └── VirtualZoo.API/
        ├── Controllers/
        ├── Models/
        ├── Services/
        ├── Data/
        ├── Configuration/
        └── VirtualZoo.API.csproj
```

## Run locally
### Requirements
- Git
- .NET SDK 10
- MongoDB Atlas cluster or compatible MongoDB instance
- Browser and local static web server
- Optional Google Maps project/Maps Embed API for map features

### 1. Clone
```bash
git clone https://github.com/Azfrk01/Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394.git
cd Virtual-Zoo-and-Wildlife-Conservation-Platform-SIH1394
```

### 2. Configure backend environment
Use your own secrets. ASP.NET Core environment variables use double underscores for nested configuration:
```text
MongoDB__ConnectionString=<your-mongodb-connection-string>
MongoDB__DatabaseName=WildSphereDB
JWT__Key=<long-random-secret>
JWT__Issuer=WildSphereAPI
JWT__Audience=WildSphereUsers
GOOGLE_MAPS_EMBED_API_KEY=<restricted-maps-key>
GEMINI_API_KEY=<your-gemini-api-key>
```
`GEMINI_API_KEY` is required for the AI Wildlife Assistant. Create/manage the key through [Google AI Studio](https://aistudio.google.com/apikey), then add it to the **backend Render service** environment variables. Do not add the key to `frontend/src/config.js`, HTML, JavaScript, README values, or source control. The key value must remain secret.
The Google Maps key is optional for non-map features. Never commit real values.

### 3. Start backend
```bash
cd backend/VirtualZoo.API
dotnet restore
dotnet run
```
Local frontend fallback expects the API at `http://localhost:5065`; adjust `frontend/src/config.js` if the backend runs at another address/port. Startup requires MongoDB settings and JWT key.

### 4. Start frontend
Serve the frontend folder via HTTP (do not use a `file://` URL):
```bash
cd frontend
python -m http.server 3000
```
Open http://localhost:3000. The checked-in config points to the deployed API; for local work, configure it to your local API and restore the production URL before committing.

## Wildlife API routes
The frontend API client calls:
| Route | Purpose |
|---|---|
| `GET /api/wildlife/inat-search?q=...` | iNaturalist taxon search |
| `GET /api/wildlife/gbif-search?q=...` | GBIF species search |
| `GET /api/wildlife/commons-images?q=...` | Commons media search |
| `GET /api/wildlife/inat-observations?taxonId=...` | iNaturalist observations |
| `GET /api/wildlife/gbif-occurrences?taxonKey=...` | GBIF occurrence lookup |

Other endpoints serve authentication, animals, habitats, saved content, learning/quiz, profile and admin. Consult backend controller source for exact methods, request bodies, route parameters and authorization.

## Deployment
Current deployment uses Render for the frontend and ASP.NET Core API, with MongoDB Atlas for persistence. Configure runtime secrets in Render environment settings, not source. Deployment behavior depends on the service's connected repository/branch and Render settings.

## QA checklist
- Backend build/startup and Render service health.
- Registration, login, logout and protected-route behavior.
- Animal search/list/detail and species/image correctness.
- Habitat data, save/unsave and profile.
- Quiz flows and results.
- Wildlife API calls, error handling and empty results.
- AI chatbot: general wildlife questions about species absent from the website catalogue; follow-up conversation context; WildSphere-specific catalogue questions; missing/invalid API key handling; Gemini quota/rate-limit and service errors.
- Panorama loading, scene navigation, zoom/reset/fullscreen.
- Zoo search and Street View for supported locations.
- All links/buttons and responsive mobile layout.
- Image URLs, attribution and licensing.

Do not claim tests passed unless they were actually run.

## Limitations
External APIs/media can change or fail; quotas, network and provider coverage affect results. Zoo listings may be incomplete. Street View may not show zoo interiors or animal enclosures. Panorama scenes require genuine compatible panorama assets. This documentation describes the implemented project/integrations but is not a guarantee of exhaustive live QA.

## Credits and licensing
Acknowledgements: iNaturalist, GBIF, Wikimedia Commons, Google Maps Platform, Pannellum, MongoDB, ASP.NET Core and Render. Third-party assets, images, maps, datasets, logos and videos may have independent license and attribution terms. Verify the license of each asset before reuse; repository source-code rights do not automatically cover third-party media.

## Contributors
Project contributors / student development team.

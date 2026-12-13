# ✈️ AI Travel Planner — Frontend

React + TypeScript (Vite) frontend for graduation project **F27_704 – AI Travel Planner Website**.

## تشغيل المشروع (Run)

```bash
npm install
cp .env.example .env      # on Windows: copy .env.example .env
npm run dev               # opens http://localhost:5173
```

- `VITE_USE_MOCK=true` → الموقع يشتغل لوحده بداتا تجريبية (مفيد للعرض قبل ما الباك اند يخلص).
- `VITE_USE_MOCK=false` → بيكلم الـ NestJS backend على `VITE_API_URL`.

Build for production: `npm run build` (output in `dist/`).

## Pages (8)

| Route | Page | Auth |
|---|---|---|
| `/` | Home / landing | – |
| `/login` | Login | – |
| `/register` | Sign up | – |
| `/explore` | Explore destinations (search + filter) | – |
| `/plan` | Plan trip form → AI generation | ✔ |
| `/trips` | My trips (search, upcoming/past) | ✔ |
| `/trips/:id` | Itinerary: day tabs, timeline, map, budget, tips, print/PDF | ✔ |
| `/profile` | Profile & travel preferences | ✔ |

## Folder structure

```
src/
  api/          client.ts (fetch + JWT), services.ts (all backend calls)
  components/   Navbar, Footer, ProtectedRoute, Loader, TripCard, DestinationCard
  context/      AuthContext (login state)
  mock/         offline data + mock AI generator
  pages/        the 8 pages + NotFound
  utils/        constants (interests, budgets), formatting helpers
  types.ts      shared data models
```

## API contract for the NestJS backend team

All responses are JSON. Authenticated routes need `Authorization: Bearer <accessToken>`.

| Method | Endpoint | Body | Returns |
|---|---|---|---|
| POST | `/api/auth/register` | `{ name, email, password }` | `{ accessToken, user }` |
| POST | `/api/auth/login` | `{ email, password }` | `{ accessToken, user }` |
| GET | `/api/users/me` | – | `User` |
| PATCH | `/api/users/me` | `{ name?, preferences? }` | `User` |
| POST | `/api/trips/generate` | `TripRequest` | `Trip` (saved) |
| GET | `/api/trips` | – | `Trip[]` |
| GET | `/api/trips/:id` | – | `Trip` |
| DELETE | `/api/trips/:id` | – | `204` |
| GET | `/api/destinations` | – | `Destination[]` |

The exact shapes of `User`, `TripRequest`, `Trip`, `DayPlan`, `Activity` and `Destination` are in `src/types.ts`.
`POST /trips/generate` is where NestJS calls the Python AI service (OpenAI + Places API) and must return a `Trip` in that shape.

Errors: standard NestJS format `{ statusCode, message, error }` — the frontend shows `message` to the user.
Enable CORS in NestJS for `http://localhost:5173` (`app.enableCors()`).

## Notes

- Maps use the free Google Maps embed (no API key needed).
- No UI library — plain CSS in `src/index.css`, fully responsive.

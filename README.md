# Football Results App

A full-stack football results and squads application with a React/TypeScript frontend and an ASP.NET Core backend.

[![Frontend CI](https://github.com/marko-krznar/Football-Results-ASP.NET-React/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/marko-krznar/Football-Results-ASP.NET-React/actions/workflows/frontend-ci.yml)
[![Backend CI](https://github.com/marko-krznar/Football-Results-ASP.NET-React/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/marko-krznar/Football-Results-ASP.NET-React/actions/workflows/backend-ci.yml)

## Project Structure

```
.
├── frontend/          # React 19 + Vite 7 + TypeScript 5 + MUI 7
├── backend/           # ASP.NET Core 10 + Entity Framework + PostgreSQL
├── .github/workflows/ # GitHub Actions CI pipelines
└── render.yaml        # Render deployment config
```

## Getting Started

### Prerequisites

- Node.js v24.14.0 (see `frontend/.nvmrc`)
- .NET 10 SDK
- PostgreSQL

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Available scripts:

| Command           | Description                     |
|-------------------|---------------------------------|
| `npm run dev`     | Start local dev server (Vite)   |
| `npm run build`   | Type-check + production build   |
| `npm run lint`    | Run ESLint                      |
| `npm run preview` | Preview production build locally |

### Backend

```bash
cd backend
dotnet restore
dotnet run
```

## CI/CD

Every pull request targeting `main` automatically triggers GitHub Actions:

| Workflow        | Trigger              | Steps                              |
|-----------------|----------------------|------------------------------------|
| **Frontend CI** | Changes in `frontend/` | `npm ci` → lint → type-check → build |
| **Backend CI**  | Changes in `backend/`  | `dotnet restore` → `dotnet build --configuration Release` |

Branch protection on `main` requires both checks to pass before a PR can be merged.

## Deployment

The app is deployed on [Render](https://render.com) via `render.yaml`:

| Service                   | Type          | Details                                  |
|---------------------------|---------------|------------------------------------------|
| `React-Football-Results`  | Static Site   | Root: `frontend`, Build: `npm run build` |
| `HPD_Superliga_backend`   | Web (Docker)  | Health check: `/healthz`                 |

Render auto-deploys on every push to `main` — after GitHub Actions CI has already verified the build.

## Technologies

| Layer        | Stack                                                         |
|--------------|---------------------------------------------------------------|
| **Frontend** | React 19, Vite 7, TypeScript 5, MUI 7, Redux Toolkit, Sass   |
| **Backend**  | ASP.NET Core 10, Entity Framework Core 10, PostgreSQL, Serilog |
| **CI/CD**    | GitHub Actions, Render                                        |

## Design system

Velocity Dark theme (`frontend/src/theme.ts`):

1. **No borders on surfaces**: separate with tonal shifts (`surface.*`), not `border` + `divider`.
2. **No hardcoded colours, radii or font sizes**: use theme tokens or typography variants.
3. **No `!important`**.
4. **Keep behaviour unchanged** during styling refactors.

| Category | Tokens / Variants |
|---|---|
| Surfaces | `palette.surface.{lowest,low,main,high,highest,bright}` |
| Radii | `theme.radii.{md,lg,card,container,pill}` |
| Typography | `h1`–`h6`, `subtitle1`–`2`, `body1`–`2`, `caption`, `overline`, `micro` (`0.7rem`) |
| Spacing | `theme.customSpacing.{1,4,6,8,12,16}` (layout rem) / `theme.spacing()` (8px steps) |

- **`Card` vs `SurfaceCard`**: use `<Card>` for content cards; use `SurfaceCard` (`interactive?: boolean`) for non-Card tonal containers or when `level` is needed.
- **`AppDialog`**: shared dialog wrapper using `MuiDialog` overrides.
- **`StatusChip`**: pill status indicator with optional `active` glow.

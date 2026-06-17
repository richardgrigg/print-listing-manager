# Print Listing Manager

A locally run web application for managing 3D-printed parts listings on Etsy and eBay, with print-job queue management and stock tracking.

## Prerequisites

- Node.js 20+
- npm 10+
- Docker & Docker Compose (for containerised local deployment)

## Quick Start (Development)

```bash
# 1. Clone and install
git clone <your-repo-url>
cd print-listing-manager
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your Etsy/eBay API credentials

# 3. Set up the database
cd packages/backend
npm run db:migrate
npm run db:seed
cd ../..

# 4. Start dev servers (frontend + backend concurrently)
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- API health check: http://localhost:3001/health

## Quick Start (Docker)

```bash
cp .env.example .env
# Edit .env with your credentials
docker compose up --build
```

- App: http://localhost:5173

## Running Tests

```bash
# All tests
npm test

# Backend unit tests only (with coverage)
npm run test:unit --workspace=packages/backend

# Backend integration tests
npm run test:integration --workspace=packages/backend

# Frontend unit tests (with coverage)
npm run test:unit --workspace=packages/frontend

# PACT consumer tests (generates pact files in ./pacts/)
npm run test:pact:consumer --workspace=packages/frontend

# PACT provider verification (reads pact files, verifies backend)
npm run test:pact:provider --workspace=packages/backend

# Full PACT pipeline (consumer → provider)
npm run test:pact
```

### Test Reports

After running tests, HTML reports are written to:

| Report | Path |
|--------|------|
| Backend unit | `reports/unit/backend-unit.html` |
| Frontend unit | `reports/unit/frontend-unit.html` |
| Backend integration | `reports/integration/backend-integration.html` |
| PACT consumer | `reports/pact/consumer-pact.html` |
| PACT provider | `reports/pact/provider-pact.html` |
| Coverage (backend) | `reports/coverage/backend/lcov-report/index.html` |
| Coverage (frontend) | `reports/coverage/frontend/lcov-report/index.html` |

## Project Structure

```
print-listing-manager/
├── packages/
│   ├── backend/               # Express + TypeScript + Prisma
│   │   ├── prisma/            # Schema and migrations
│   │   ├── src/
│   │   │   ├── routes/        # Express routers
│   │   │   ├── services/      # Business logic
│   │   │   ├── db/            # Prisma client singleton
│   │   │   └── types/         # Shared TypeScript types
│   │   └── tests/
│   │       ├── unit/          # Unit tests (mocked DB)
│   │       ├── integration/   # Integration tests (test SQLite)
│   │       └── pacts/         # PACT provider verification
│   └── frontend/              # React + TypeScript + Vite
│       ├── src/
│       │   ├── components/    # UI components
│       │   ├── pages/         # Page-level compositions
│       │   ├── services/      # API client functions
│       │   └── types/         # Shared TypeScript types
│       └── tests/
│           ├── unit/          # Component unit tests (RTL)
│           └── pacts/         # PACT consumer tests
├── pacts/                     # Generated PACT contract files
├── reports/                   # Test HTML reports (git-ignored)
├── .github/workflows/ci.yml   # GitHub Actions CI pipeline
└── docker-compose.yml
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/models` | List all models |
| POST | `/api/models` | Create a model |
| GET | `/api/listings` | List all listings |
| POST | `/api/listings` | Create a draft listing |
| PATCH | `/api/listings/:id` | Update a listing |
| POST | `/api/listings/:id/publish` | Publish a listing |
| POST | `/api/listings/:id/archive` | Archive a listing |
| GET | `/api/print-jobs` | List all print jobs |
| POST | `/api/print-jobs` | Create a print job |
| POST | `/api/print-jobs/generate-suggested` | Auto-generate jobs for below-target models |
| PATCH | `/api/print-jobs/:id/status` | Update job status |
| POST | `/api/print-jobs/:id/confirm` | Confirm a suggested job |
| GET | `/api/stock` | List all stock levels |
| GET | `/api/stock/below-target` | Models below target stock |
| PATCH | `/api/stock/:modelId/target` | Update target stock for a model |

## Environment Variables

See `.env.example` for all required variables. Never commit `.env` to version control.

## CI/CD

The GitHub Actions pipeline (`.github/workflows/ci.yml`) runs automatically on every push to `main` or `develop`:

1. Install dependencies
2. Generate Prisma client
3. Backend unit tests
4. Backend integration tests
5. Frontend unit tests
6. PACT consumer contract tests
7. PACT provider verification
8. Build (backend + frontend)
9. Upload test reports and coverage as artefacts (retained 30 days)

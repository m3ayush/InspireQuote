# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Backend (Node.js/Express)
```bash
cd backend
npm install              # Install dependencies
npm run dev              # Start dev server with nodemon (auto-reload)
npm start                # Start production server
```

### Frontend (React/Vite)
```bash
cd frontend
npm install              # Install dependencies
npm run dev              # Start dev server (usually http://localhost:5173)
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
```

### Database Setup

**MySQL:**
```bash
mysql -u root -p < backend/src/db/schema.mysql.sql
mysql -u root -p inspirequote < backend/src/db/seed.sql
```

**PostgreSQL:**
```bash
psql -U postgres -f backend/src/db/schema.postgres.sql
psql -U postgres -d inspirequote -f backend/src/db/seed.sql
```

## Architecture Overview

### Project Structure
This is a **monorepo** with separate frontend and backend directories. Frontend and backend run as independent services that communicate via REST API.

### Backend Architecture (Express MVC Pattern)
- **Entry Point**: `backend/src/server.js` - Express app setup, middleware, routes
- **Database Layer**: `backend/src/config/database.js` - Dual database support (MySQL/PostgreSQL) with connection pooling
- **Controllers**: `backend/src/controllers/quoteController.js` - Business logic, handles all CRUD operations
- **Routes**: `backend/src/routes/quoteRoutes.js` - API endpoint definitions
- **Database Schema**: `backend/src/db/` - SQL schemas and seed data

**Key Backend Patterns:**
- Database abstraction layer that switches between MySQL and PostgreSQL based on `DB_TYPE` env var
- In-memory caching for daily quote (refreshes every 24 hours)
- Unified query handling with conditional SQL syntax for both database types
- Error handling middleware for consistent API responses

### Frontend Architecture (React SPA)
- **Entry Point**: `frontend/src/main.jsx` - React DOM render
- **Root Component**: `frontend/src/App.jsx` - App state management, view routing, API integration
- **Components**: `frontend/src/components/` - Presentational React components (Navbar, QuoteCard, etc.)
- **API Layer**: `frontend/src/services/api.js` - Centralized fetch wrapper for all backend calls
- **Styling**: Tailwind CSS + PostCSS

**Key Frontend Patterns:**
- Single-page application with view-based routing (no React Router - uses state for views)
- Centralized state management in App.jsx (no Redux/Context)
- API abstraction layer with consistent error handling
- Toast notifications for user feedback (react-toastify)

### Database Schema
**Single Table**: `quotes`
- `id` (Primary Key, Auto-increment)
- `author` (VARCHAR/TEXT)
- `text` (TEXT)
- `category` (VARCHAR)
- `date_added` (DATETIME/TIMESTAMP)
- Indexes on `category` and `date_added` for query performance

### API Communication
Frontend calls backend via REST API:
- Base URL configured via `VITE_API_URL` environment variable
- All endpoints prefixed with `/api`
- Standard REST verbs (GET, POST, PUT, DELETE)

## Environment Configuration

### Backend `.env`
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `DB_TYPE` - Database type: `mysql` or `postgres`
- `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` - Database credentials
- `DB_PORT` - PostgreSQL port (default: 5432)

### Frontend `.env`
- `VITE_API_URL` - Backend API endpoint (e.g., `http://localhost:5000/api`)

## Key Technical Details

### Database Flexibility
The backend supports both MySQL and PostgreSQL via runtime switching. Controllers use `isPostgres` flag to conditionally execute database-specific SQL:
- Random queries: `RANDOM()` (Postgres) vs `RAND()` (MySQL)
- Parameter placeholders: `$1, $2` (Postgres) vs `?` (MySQL)
- Case-insensitive search: `ILIKE` (Postgres) vs `LIKE` (MySQL)

### Daily Quote Caching
The `/api/quote/random` endpoint caches the daily quote in memory. Cache invalidates at midnight (based on date string comparison).

### Component Data Flow
App.jsx manages all state and passes data down to presentational components. Modal state controlled by parent (App.jsx).

## Deployment Targets
- **Frontend**: Vercel (Vite build)
- **Backend**: Render (Node.js service)
- **Database**: PlanetScale (MySQL) or Supabase (PostgreSQL)

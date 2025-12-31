# RooferOS

## Overview

RooferOS is an AI-powered operating system designed specifically for roofing companies. The application helps roofing businesses automate call handling, manage leads through a visual pipeline, track weather alerts for storm-related opportunities, and streamline their operations. The target users are roofing business owners, office managers, and dispatchers who need a simple, non-technical interface to manage their business.

The core value proposition is: never miss calls, respond faster to leads, book more inspections, close more roof jobs, and generate more reviews — all automatically.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Build Tool**: Vite
- **Fonts**: Inter (body) and Oswald (display/headings)

The frontend follows a page-based structure with shared layout components. Key pages include:
- Login/Onboarding flow
- Main Dashboard with KPI cards and charts
- AI Receptionist (call logs and transcripts)
- Leads Pipeline (Kanban-style board)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Style**: RESTful JSON APIs under `/api/*` prefix
- **Development**: tsx for hot-reloading TypeScript

The server handles API routes, serves static files in production, and integrates with Vite dev server during development.

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `db:push` command

Key data models:
- Users (business accounts)
- Calls (AI receptionist call logs with transcripts)
- Leads (sales pipeline with stages)
- Weather Alerts (storm tracking for outreach)

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/  # UI components (shadcn/ui)
│   │   ├── pages/       # Route pages
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and API client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Database operations
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code (schema, types)
└── migrations/       # Database migrations
```

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- `pg` driver for Node.js connection pooling
- `connect-pg-simple` for session storage

### UI Components
- Full shadcn/ui component library with Radix UI primitives
- Recharts for data visualization (dashboard charts)
- Embla Carousel for carousels
- Lucide React for icons
- date-fns for date formatting

### Development Tools
- Vite with React plugin
- Tailwind CSS v4 with `@tailwindcss/vite` plugin
- TypeScript with strict mode
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)

### Production Build
- esbuild for server bundling
- Vite for client bundling
- Output to `dist/` directory
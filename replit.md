# Vanguard Logistics

## Overview

Vanguard Logistics is a modern logistics and freight services website built as a full-stack TypeScript application. The platform provides shipment tracking, quote requests, and an admin dashboard for managing logistics operations. It targets both B2B and B2C customers who need freight forwarding, warehousing, customs brokerage, and supply chain visibility services.

The application features a public-facing marketing site with service information, a real-time shipment tracking system, a multi-step quote request form, and an administrative interface for managing shipments and quotes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS v4 with custom theme variables for brand colors (Deep Ocean Blue primary, Signal Orange secondary, Data Teal accent)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api` prefix
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod schemas with drizzle-zod integration for type-safe request validation

### Data Storage
- **Database**: PostgreSQL accessed via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Tables**: 
  - `shipments` - Tracking data with JSONB events array
  - `quotes` - Customer quote requests
  - `users` - Admin authentication
  - `subscribers` - Email notification subscriptions

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # UI components (layout, home, admin, ui)
│   ├── pages/           # Route pages
│   ├── hooks/           # Custom React hooks
│   └── lib/             # Utilities and query client
├── server/              # Express backend
│   ├── routes.ts        # API route definitions
│   ├── storage.ts       # Database access layer
│   └── db.ts            # Database connection
├── shared/              # Shared types and schemas
│   └── schema.ts        # Drizzle table definitions
└── migrations/          # Database migrations
```

### Key Design Patterns
- **Shared Schema**: Database schemas defined once in `shared/schema.ts`, used by both frontend (for types) and backend (for queries)
- **Storage Abstraction**: `IStorage` interface in `server/storage.ts` abstracts database operations
- **API Client**: Centralized fetch wrapper in `client/src/lib/queryClient.ts` with error handling
- **Component Composition**: shadcn/ui components with consistent styling through CSS variables

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations with `drizzle-kit push` command

### UI Libraries
- **Radix UI**: Accessible component primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality
- **React Day Picker**: Date selection components

### Build & Development
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development

### Form Handling
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **zod-validation-error**: Human-readable validation messages

### Session Management
- **connect-pg-simple**: PostgreSQL session store (available but not fully implemented)
- **express-session**: Session middleware
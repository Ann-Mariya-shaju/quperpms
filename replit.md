# Overview

This is a dental clinic management system called "ToothClub" built with a modern full-stack architecture. The application provides a dashboard for managing appointments, patients, invoices, and general clinic operations. It features a clean, professional interface designed for dental practice workflows with a focus on appointment scheduling and patient management.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/UI components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management with no caching (always fresh data)
- **Forms**: React Hook Form with Zod validation through Hookform resolvers

## Backend Architecture  
- **Runtime**: Python 3.11 with FastAPI framework
- **Language**: Python with async/await support
- **API Pattern**: RESTful API design with `/api` prefix routing and automatic OpenAPI documentation
- **Development**: Uvicorn server with hot reload for development
- **Features**: Built-in data validation, automatic API docs, CORS support
- **Architecture**: Clean modular repository-first pattern with layered separation:
  - `models/` → Pydantic schemas for request/response validation
  - `repositories/` → Data access layer with hardcoded in-memory data and CRUD operations
  - `services/` → Business logic layer that orchestrates repository calls
  - `routes/` → HTTP layer with FastAPI routers that delegate to services
  - `main.py` → Minimal app initialization with middleware and router includes
  - `db/` → Stub files for future database implementation

## Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Connection**: Neon Database serverless driver for PostgreSQL connectivity
- **Migrations**: Drizzle Kit for schema migrations management
- **Schema**: Shared schema definitions between client and server in TypeScript

## Authentication & Session Management
- **Session Storage**: PostgreSQL-based sessions using connect-pg-simple
- **Session Strategy**: Express sessions with PostgreSQL persistence
- **User Schema**: Basic user model with username/password authentication

## Design System
- **Component Library**: Comprehensive UI component system with consistent styling
- **Theme**: Neutral color palette with CSS custom properties for dynamic theming
- **Typography**: Inter and Plus Jakarta Sans fonts for modern, readable interface
- **Layout**: Responsive design with mobile-first approach using Tailwind breakpoints
- **Icons**: Lucide React for consistent iconography

## Development Workflow
- **Monorepo Structure**: Client, server, and shared code organized in separate directories
- **Hot Reload**: Vite dev server with Express middleware for seamless development
- **TypeScript**: Strict type checking across the entire codebase
- **Path Aliases**: Configured import aliases for cleaner code organization

# External Dependencies

## Database & ORM
- **Neon Database**: Serverless PostgreSQL hosting via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe ORM with `drizzle-orm` and `drizzle-zod` for validation
- **Drizzle Kit**: Database toolkit for migrations and schema management

## UI & Styling
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Class Variance Authority**: Utility for creating variant-based component APIs
- **Clsx**: Conditional class name utility for dynamic styling

## State Management & Data Fetching  
- **TanStack React Query**: Powerful data synchronization for server state
- **React Hook Form**: Performant forms with minimal re-renders
- **Hookform Resolvers**: Integration layer for Zod schema validation

## Development Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution engine for development server
- **Replit Integration**: Development environment integration with Replit-specific plugins

## Utilities & Enhancement
- **Date-fns**: Modern date utility library for date manipulation
- **Nanoid**: Compact URL-safe unique string ID generator
- **CMDK**: Command menu component for enhanced user interactions
- **Embla Carousel**: Smooth carousel/slider component for content display
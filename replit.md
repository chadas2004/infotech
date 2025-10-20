# Africa Infotech Innovation

## Overview

Africa Infotech Innovation is a professional IT services website built for presenting and selling IT services in Africa. The application is a modern, full-stack web platform featuring a public-facing marketing site with service listings, contact forms, quote requests, and an authenticated admin dashboard for managing inquiries and services.

The project is designed to be a high-quality, responsive, and secure platform that showcases IT services (web development, cybersecurity, infrastructure, cloud solutions, etc.) while providing tools for customer engagement and business management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. The application follows a page-based structure with routes for public pages (Home, Services, About, Contact, Quote) and protected admin routes (Dashboard, Messages, Quotes, Services management).

**UI Component System**: Built on shadcn/ui with Radix UI primitives, providing a comprehensive set of accessible, customizable components. The design system uses the "new-york" style variant with Tailwind CSS for styling.

**Design System**: 
- Uses Inter font family for both headings and body text
- Implements a custom color palette with light/dark mode support based on HSL values
- Custom elevation system with hover and active states (`hover-elevate`, `active-elevate-2`)
- Design inspired by modern B2B/SaaS platforms (Stripe, Vercel, Linear)
- Professional blue primary color (220 90% 45%) with green accent for CTAs (142 70% 45%)
- Company logo featuring Africa map with circuit board/network design integrated throughout the site

**State Management**: React Query (TanStack Query) for server state management with aggressive caching strategies (staleTime: Infinity, no refetch on window focus).

**Theming**: Custom theme provider supporting light/dark modes with localStorage persistence. Theme state managed through React Context.

**Internationalization**: French language support (site content is in French).

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API endpoints organized in `/api` namespace:
- `/api/admin/*` - Admin authentication (login, logout, status)
- `/api/contact` - Public contact form submissions
- `/api/quotes` - Quote request submissions
- `/api/services` - Service listings (public and admin endpoints)

**Authentication**: Local username/password authentication using passport-local strategy. Session-based authentication with PostgreSQL session storage. Protected admin routes use `isAdmin` middleware.

**Admin Credentials**:
- Username: `infotech2025`
- Password: `infotech2025` (stored as bcrypt hash in database)
- Login page: `/login`

**Authentication Flow**:
- Unauthenticated users accessing `/admin/*` routes are redirected to `/login`
- Login POST to `/api/admin/login` with username/password
- Logout POST to `/api/admin/logout`
- Status check GET `/api/admin/status` returns authentication state

**Request Logging**: Custom middleware logs API requests with method, path, status code, duration, and response preview (truncated to 80 characters).

**Development Features**: 
- Vite integration in development mode with HMR
- Replit-specific plugins (cartographer, dev banner, runtime error overlay)
- Static file serving in production

### Data Storage

**Database**: PostgreSQL (via Neon serverless) with connection pooling.

**ORM**: Drizzle ORM for type-safe database operations with Zod schema validation.

**Schema Design**:
- `sessions` - Session storage (required for passport.js)
- `users` - User profiles (legacy, not currently used)
- `admins` - Admin accounts with username and bcrypt password hash
- `contactMessages` - Contact form submissions with read tracking
- `quoteRequests` - Quote requests with status management
- `services` - Service catalog with slug-based routing, active/inactive status

**Data Validation**: Drizzle-zod integration generates TypeScript types and Zod schemas from database schema, ensuring end-to-end type safety from database to API to frontend.

**Migration Strategy**: Drizzle Kit for schema migrations with push-based deployment (`db:push` script).

### External Dependencies

**Authentication**:
- passport.js with passport-local strategy for username/password authentication
- bcryptjs for password hashing
- Session management via `connect-pg-simple`
- Environment variable: `SESSION_SECRET`

**Database Service**: 
- Neon PostgreSQL (serverless)
- WebSocket support for serverless connections
- Environment variable: `DATABASE_URL`

**Third-Party Integrations**:
- WhatsApp Business integration (phone numbers: +229 95 79 23 29, +229 91 14 24 78)
- Google Fonts (Inter font family)

**UI Component Libraries**:
- Radix UI primitives for accessible components
- Lucide React for icons
- React Hook Form with Zod resolvers for form validation
- date-fns for date manipulation
- cmdk for command palette functionality
- Framer Motion for animations and micro-interactions

**Animation System**:
- FadeIn component: Fade and slide animations from various directions (up/down/left/right)
- StaggerContainer/StaggerItem: Sequential animations for lists and grids
- AnimatedImage: Image zoom effects with hover interactions
- ScaleIn: Scale-up animations on scroll
- Hero section: Background zoom-in effect (scale 1.1 → 1) with staggered text animations
- Service cards: Hover lift effect (y: -8px) with 360° icon rotation on hover
- Stats section: Spring-based scale animations with staggered delays
- Button animations: Scale effects on hover and tap
- Logo: Subtle hover scale animation
- All animations use viewport detection and trigger once on scroll into view

**Build & Development Tools**:
- Vite for frontend bundling
- esbuild for backend bundling
- tsx for development server
- Tailwind CSS with PostCSS
- Replit-specific Vite plugins

**Environment Configuration**: Requires `DATABASE_URL`, `REPLIT_DOMAINS`, and `SESSION_SECRET` environment variables for full functionality.

### Recent Changes (October 2025)

**Authentication System Migration**:
- Replaced Replit Auth (OAuth/OIDC) with local username/password authentication
- Implemented passport-local strategy for admin login
- Created `admins` table in database for storing admin credentials
- Added `/login` page with username/password form
- Admin credentials: username `infotech2025`, password `infotech2025`
- All admin routes now protected with `isAdmin` middleware instead of `isAuthenticated`
- Login/logout flow updated to use `/api/admin/login` and `/api/admin/logout` endpoints
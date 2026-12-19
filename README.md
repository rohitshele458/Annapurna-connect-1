# AnnapurnaConnect

**AnnapurnaConnect** is a full-stack web application that connects college messes and canteens with nearby NGOs and delivery partners to redistribute surplus cooked food quickly and safely.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
- **3D Hero Visual:** Three.js + React Three Fiber (`@react-three/fiber`) with WebGL ErrorBoundary, 2D SVG fallback, and `prefers-reduced-motion` support
- **Backend:** Next.js Route Handlers + Server-Sent Events (`/api/events`) for real-time updates
- **Database:** Prisma ORM + SQLite (`prisma/dev.db`) for zero-config local setup
- **Auth & RBAC:** JWT HTTP-only session cookies (`jose`) + `bcryptjs` password hashing with role validation (`MESS`, `NGO`, `DELIVERY`)

## Prerequisites

- Node.js 20+ (tested on Node.js v22 LTS)
- npm

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` (already pre-configured for local SQLite):
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="annapurna-connect-dev-secret-change-in-production-2026"
   NEXT_PUBLIC_APP_NAME="AnnapurnaConnect"
   ```

3. **Push Prisma schema and seed realistic sample data:**
   ```bash
   npm run db:push
   npm run db:seed
   ```
   To reset and re-seed fresh countdown timers at any time:
   ```bash
   npm run db:reset
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Production build & start:**
   ```bash
   npm run build
   npm start
   ```

## Demo Credentials (Password: `annapurna123`)

| Role | Login Route | Email | Dashboard |
| :--- | :--- | :--- | :--- |
| **Mess / Canteen** | `/login/mess` | `mess@annapurna.edu` (or `canteen@annapurna.edu`) | `/dashboard/mess` |
| **NGO Partner** | `/login/ngo` | `ngo@annapurna.edu` (or `kitchen@annapurna.edu`) | `/dashboard/ngo` |
| **Delivery Partner** | `/login/delivery` | `rider@annapurna.edu` (or `fleet@annapurna.edu`) | `/dashboard/delivery` |

A **Quick Role Switcher** is also built into the top-right **Login** menu for instant testing.

## Core API Endpoints

- `POST /api/auth/login` — Authenticates credentials with optional `expectedRole` (`mess`, `ngo`, `delivery`) and sets HTTP-only JWT cookie
- `GET /api/auth/me` — Returns current authenticated user profile
- `POST /api/auth/logout` — Clears session cookie
- `GET /api/food-listings` — Lists surplus food filtered by `status`, `dietary`, `search`, and `mine`; auto-expires elapsed items
- `POST /api/food-listings` (`MESS` role) — Creates a surplus listing with server-computed `expiresAt`
- `POST /api/food-listings/:id/claim` (`NGO` role) — Atomic database transaction preventing double-claims and creating a delivery assignment
- `POST /api/food-listings/:id/impact` (`NGO` role) — Logs distributed meal counts and community impact notes
- `GET /api/deliveries` — Lists delivery runs with route details
- `POST /api/deliveries/:id/status` (`DELIVERY` role) — Progresses transit milestones (`ASSIGNED` -> `PICKED_UP` -> `DELIVERED`) with timestamps
- `GET /api/events` — Server-Sent Events (SSE) stream for live client synchronization

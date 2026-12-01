# GTSE CRM

A centralized CRM foundation for GTSE Sales, Reservations, and Management. This starter establishes the project structure, dependencies, responsive pages, and local development workflow.

## Run locally

Use Node.js 24 (`nvm use` if you use nvm) and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables or database are needed for the sample-data demo. Stop the server with Ctrl+C.

## Starter pages

| URL             | Purpose                                                            |
| --------------- | ------------------------------------------------------------------ |
| `/dashboard`    | Combined overview, booking totals, revenue chart, recent activity  |
| `/sales`        | Individual weekly 60 / 30 / 5 sales goals                          |
| `/accounts`     | Sales client list, 11-column full table, and clickable details     |
| `/pipeline`     | Opportunity stages                                                 |
| `/activities`   | Searchable outreach and meeting log                                |
| `/reservations` | Operations overview and assigned requests                          |
| `/bookings`     | Unique inquiries, 23-column full table, and reservation details    |
| `/suppliers`    | Supplier/partner list, 11-column full table, and clickable details |
| `/events`       | Sports event directory                                             |
| `/reports`      | Confirmed-booking revenue, supplier cost, profit, and margin       |
| `/settings`     | Setup status and remaining implementation work                     |
| `/login`        | Welcome/demo entry page; real authentication is not implemented    |
| `/api/health`   | App health response                                                |

The client, supplier, and inquiry lists open individual records when you select a company or inquiry number. A **Full table view** button shows every original spreadsheet column; **Compact list view** switches back without clearing search. Detail pages also link to the full table. Unprovided fields remain blank. Existing sample fields such as source, account focus, assigned owner, and separate supplier costs remain available in record details.

There is one row per unique inquiry reference. The reservations log displays supplied financial values without calculating supplier totals, UTILIDAD, or NET %. Its business-type and FIT/group fields remain independent of the existing traveler classification. Only the column structure was provided by the client; no client spreadsheet rows have been imported. The existing demo overview/reports retain their earlier sample calculations.

## Folder structure

```text
src/
  app/                  # Routes, layouts, global styles, API handlers
    (workspace)/        # Starter pages with shared navigation
    api/health/
    login/
  components/
    layout/             # App shell and navigation
    shared/             # Page headers, searchable tables, stats
    ui/                 # shadcn-compatible button, card, badge
  features/
    accounts/           # Zod validation
    bookings/           # Classification and financial calculations
    dashboard/          # Overview and revenue chart
    records/            # Client column definitions and list/detail mappings
    sales/              # Weekly KPI calculations
  lib/
    supabase/           # Browser/server factories and env validation
    mock-data.ts        # Fictional fixtures
  types/                # Shared domain interfaces
supabase/migrations/    # Reserved for database schema and RLS
tests/e2e/              # Desktop and mobile browser smoke checks
.github/workflows/      # CI checks
```

## Development commands

```bash
npm run typecheck       # Strict TypeScript checks
npm test                # Domain calculation tests
npm run test:watch      # Watch unit tests
npm run build           # Production compilation
npm start               # Serve the production build
npm run lint            # ESLint
npm run format          # Prettier
npx playwright install chromium
npm run test:e2e        # Desktop/mobile Chromium smoke checks
```

CI installs from the committed lockfile, checks types, runs unit tests, builds the application, and runs browser smoke checks against the production build. Local browser tests start their own development server on port 3100.

Tailwind CSS v4 uses `src/app/globals.css` and `postcss.config.mjs`; a separate `tailwind.config.ts` is not needed. `components.json` configures shadcn aliases. Add more components with `npx shadcn@latest add <component>` when needed.

## Connect Supabase later

The Supabase client factories are prepared but are not called by demo pages. Adding environment variables alone does not switch the app to live data.

1. Create a development/staging Supabase project. Copy `.env.example` to `.env.local` and set the public URL and publishable key. Keep credentials out of Git; never put a service-role key in a `NEXT_PUBLIC_` variable.
2. Set up the Supabase CLI and versioned SQL migrations under `supabase/migrations/`. Model profiles/roles, organizations, contacts, opportunities, activities, meetings, bookings, suppliers, events, services, costs, and tasks as related tables. No database schema, policies, buckets, users, or seed records have been created yet.
3. Implement sign-in, sign-out, session refresh, and protected routes. The server client factory alone is not a complete authentication implementation.
4. Enforce permissions through authenticated server operations and PostgreSQL row-level security (RLS). Keep confidential supplier costs and margins in separately protected records. Sales must not retrieve them through queries, joins, reports, or exports. Do not trust client-provided or user-editable roles.
5. Generate database types into `src/types/database.ts` and replace fixtures with authorized data-access functions. Test Sales, Reservations, and Admin access using actual database identities before introducing customer data.

Enforce a unique inquiry number in the future database. Store supplied inquiry amounts and percentages without introducing calculation rules. Match all 11 directory and 23 reservations columns defined in `src/features/records/fields.ts`, retain inquiry-specific agency/contact snapshots, and preserve original source values during any future import.

This is a read-only demo, with no persistence, real login, or role enforcement. All workspaces expose fictional sample data. The full CRM workflows, database schema/RLS, separate contact records, form mutations, reminders, vouchers, and exports remain to be built. No paid service or deployment was created.

## Development boundaries and next steps

Keep route files focused on composing pages, shared presentation in `components/`, domain validation/calculations and their tests in `features/`, and service adapters in `lib/`. Add future schema changes to `supabase/migrations/`. Keep provider-specific integrations separate from core business operations.

The fixtures use a fixed reporting week of November 9–15, 2026, with America/Chicago boundaries. Event dates are fictional. Money is stored as integer USD cents; reports currently cover the entire confirmed sample portfolio, not a live monthly period. Primary contacts are summaries, not a separate contact-management system.

Meeting fixtures use `occurredAt` as the booked-at timestamp. A live implementation needs canonical meeting records and status history rather than counting timeline copies. GTSE must confirm reporting timezone, KPI definitions, completed/no-show meeting handling, traveler classification, financial inclusion rules, and access rights before the affected workflows are finalized.

The next functional milestone is login with tested permissions and persistent organization/contact creation and editing. Then complete the connected workflow: organization → outreach → qualified opportunity → transactional handoff to Reservations → confirmed booking with protected supplier costs. Vouchers, reminders, imports/exports, scheduling, email, AI notes, and accounting integrations remain later work.

## Dependency audit

The initial audit reports a moderate denial-of-service advisory in `minimatch`, pulled in by TypeScript ESLint tooling (seven affected dependency entries). `npm audit fix` currently leaves it unresolved because the patched major version is outside the upstream constraint. This is development tooling, not the application's production dependency tree. Recheck when updating dependencies; no forced major override is applied.

# GTSE CRM

A centralized CRM foundation for GTSE Sales, Reservations, and Management. The responsive demo pages and local Supabase database are set up. Pages still read fictional fixtures; sign-in and persistent forms are the next milestone.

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
| `/events`       | Event directory, event details, and linked travel inquiries        |
| `/reports`      | Confirmed-booking revenue, supplier cost, profit, and margin       |
| `/settings`     | Setup status and remaining implementation work                     |
| `/login`        | Welcome/demo entry page; real authentication is not implemented    |
| `/api/health`   | App health response                                                |

The client, supplier, and inquiry lists open individual records when you select a company or inquiry number. A **Full table view** button shows every original spreadsheet column; **Compact list view** switches back without clearing search. Detail pages also link to the full table. Unprovided fields remain blank. Existing sample fields such as source, account focus, assigned owner, and separate supplier costs remain available in record details.

Events cover sports, concerts, corporate experiences, and other categories. Selecting an event opens its dates, venue, destination, and linked inquiries/groups. Confirmed passenger totals exclude pending and cancelled inquiries. Inquiry details link back to their event. Links use stable event IDs, with foreign keys in the database.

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
    events/             # Event links and traveling-group summaries
    records/            # Client column definitions and list/detail mappings
    sales/              # Weekly KPI calculations
  lib/
    supabase/           # Browser/server factories and env validation
    mock-data.ts        # Fictional fixtures
  types/                # Domain interfaces and generated database types
scripts/                # Local public env and database type generation
supabase/
  config.jsonc          # Local development services
  migrations/           # Versioned schema and access restrictions
  seed.sql              # Fictional demo records, no real accounts or passwords
  tests/database/       # Database integrity and permission tests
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

CI installs from the committed lockfile, checks types, runs unit tests, builds the application, and runs browser smoke checks against the production build. A separate database job applies migrations and seeds, tests database integrity/permissions, and checks generated types for drift. Local browser tests start their own development server on port 3100.

Tailwind CSS v4 uses `src/app/globals.css` and `postcss.config.mjs`; a separate `tailwind.config.ts` is not needed. `components.json` configures shadcn aliases. Add more components with `npx shadcn@latest add <component>` when needed.

## Local Supabase database

Use Docker Desktop (running), Node.js 24, and `npm ci`. The Supabase CLI is pinned in the project; a global CLI installation is unnecessary.

```bash
npm run db:start       # First run downloads images, applies migrations and seeds
npm run db:env         # Writes only local public URL/key into ignored .env.local
npm run db:test        # Integrity, exact spreadsheet columns, and access tests
npm run db:types       # Regenerate src/types/database.ts from the local database
npm run dev
```

Open **http://127.0.0.1:54323** for Supabase Studio and **http://localhost:3000** for the CRM demo. Local API: `http://127.0.0.1:54321`; local Postgres port: `54322`. Use these development services only on your computer. The Studio table editor lets you inspect the actual seeded database; the website does not query it yet.

```bash
npm run db:status                     # Local endpoints and credentials; do not share output
npm run db:new -- describe_the_change # Create a new versioned SQL migration
npm run db:migrate                    # Apply pending migrations locally
npm run db:reset                      # DELETE local DB data, then rebuild migrations + seed
npm run db:stop                       # Stop services while retaining local database volumes
```

These CLI v3 commands target the local database by default. Keep future changes in new migrations. `db:reset` is for disposable development records; it deletes local edits. The env helper preserves unrelated variables and refuses to replace a different project's URL. Restart Next.js after changing environment variables.

The schema contains staff members, organizations and directory roles, separate contacts, events, opportunities, meetings and attendees, sales activities, inquiries, inquiry financials, and supplier cost lines. A company may be both a client and supplier/partner. Each inquiry has one unique reference (case-insensitive), and each opportunity can create at most one inquiry. Event and contact relationships are enforced by foreign keys. Historical agency/contact details stay on the inquiry even when a directory record changes.

The `sales_client_list` and `supplier_partner_details` views expose the original 11 columns; `reservations_log` exposes the original 23, in the order defined in `src/features/records/fields.ts`. Supplied financial entries are text, preserving currency/percentage formatting without calculating totals, UTILIDAD, or NET %. Original numeric demo prices and separate cost lines are also retained. Blank supplied fields remain null. Complete original fixture rows are archived in `crm_private.source_rows`, outside the API schemas, so source financial data cannot leak through an otherwise public JSON field. Future imports must archive original rows there before mapping them.

The seed contains five clients, three suppliers, five events, four inquiries, and their related fictional records. It creates no authentication accounts, passwords, or real client data. The migration enables row-level security and denies browser roles access to all CRM tables/views. This is a secure foundation; role-specific access policies and application login are still to be implemented. Financial records are separate from the general inquiry data.

`src/types/database.ts` is generated from the actual local schema and used by the browser/server Supabase client factories. The factories are prepared but are not called by demo pages. Adding environment variables alone does not switch the app to live data.

## Hosted development and next integration

A hosted Supabase project has **not** been created or linked. Connect the Supabase plugin/account before provisioning the shared development project. The local database works independently of a hosted account. Once the hosted project exists:

1. Link it with `npx supabase link --project-ref YOUR_PROJECT_REF`, then apply the reviewed schema with `npx supabase db push --remote`. Do not reset a hosted database or upload fictional seed data to production.
2. Copy its public URL and publishable key into `.env.local` or the hosting provider's environment settings. Keep credentials out of Git; never put a service-role/secret key in a `NEXT_PUBLIC_` variable. Do not run `db:env` against hosted settings.
3. Implement sign-in, sign-out, session refresh, protected routes, and server-validated staff roles. The server client factory alone is not a complete authentication implementation. Add and test role-specific RLS policies, including access through views, reports, and exports, before introducing customer data.
4. Replace fixtures with authorized database queries and persistent forms. Test Sales, Reservations, and Admin access using actual database identities. Sales must not retrieve confidential supplier costs or margins. Add tasks, reminders, vouchers, and other workflows in later migrations as their requirements are confirmed.

The website is still a read-only demo with no real login or persistent UI actions. All workspaces expose fictional sample data. The database is ready locally, with access denied until authentication is implemented. No paid service or deployment was created.

## Development boundaries and next steps

Keep route files focused on composing pages, shared presentation in `components/`, domain validation/calculations and their tests in `features/`, and service adapters in `lib/`. Add future schema changes to `supabase/migrations/`. Keep provider-specific integrations separate from core business operations.

The fixtures use a fixed reporting week of November 9–15, 2026, with America/Chicago boundaries. Event dates are fictional. Existing demo reports use integer USD cents and cover the entire confirmed sample portfolio, not a live monthly period. The new database keeps supplied financial strings alongside original demo cents without inventing calculation rules. The UI still shows primary-contact summaries; the database supports separate contact records.

Meeting fixtures use `occurredAt` as the booked-at timestamp. The database preserves this on a canonical meeting record; unknown scheduled times remain null. Status history and the live reporting workflow remain to be implemented. GTSE must confirm reporting timezone, KPI definitions, completed/no-show meeting handling, traveler classification, financial inclusion rules, and access rights before the affected workflows are finalized.

The next functional milestone is login with tested permissions and persistent organization/contact creation and editing. Then complete the connected workflow: organization → outreach → qualified opportunity → transactional handoff to Reservations → confirmed booking with protected supplier costs. Vouchers, reminders, imports/exports, scheduling, email, AI notes, and accounting integrations remain later work.

## Dependency audit

The Supabase setup includes compatible dependency security fixes in the lockfile. Run `npm audit` when updating dependencies; no forced major overrides are applied.

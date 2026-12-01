import { Check, CircleDashed } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
export const metadata = { title: "Team & settings" };
export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="TEAM FOUNDATION"
        title="Team & settings"
        description="A shared starting point for the people building GTSE CRM."
      />
      <div className="dashboard-grid">
        <Card>
          <div className="card-heading">
            <div>
              <h2>Ready for your team</h2>
              <p>The foundation available in this starter</p>
            </div>
          </div>
          <ul className="checklist">
            {[
              "Next.js App Router with strict TypeScript",
              "Shared navigation and responsive starter pages",
              "Searchable sample-data directories",
              "60 / 30 / 5 KPI calculation helpers",
              "Supabase browser and server client factories",
              "Local Supabase schema and fictional development records",
              "Unit tests, browser checks, and CI configuration",
            ].map((item) => (
              <li key={item}>
                <Check size={17} />
                {item}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <div className="card-heading">
            <div>
              <h2>Next implementation steps</h2>
              <p>Connect the foundation to real workflows</p>
            </div>
          </div>
          <ul className="checklist pending">
            {[
              "Connect a shared hosted Supabase project",
              "Implement sign-in and session refresh",
              "Enforce Sales, Reservations, and Admin access with RLS",
              "Add forms and validated server mutations",
              "Implement opportunity-to-booking handoff",
              "Add reminders, trip services, and exports",
            ].map((item) => (
              <li key={item}>
                <CircleDashed size={17} />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="info-strip">
        Development demo: all sample workspaces are accessible. Role-based
        authorization, user management, live data, and real sign-in are not
        implemented. Adding environment variables alone does not enable them.
      </div>
    </>
  );
}

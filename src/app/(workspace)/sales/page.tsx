import Link from "next/link";
import { ArrowUpRight, Building2, Handshake, Video } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import {
  activities,
  DEMO_WEEK,
  organizationName,
  opportunities,
} from "@/lib/mock-data";
import { weeklyMetrics, WEEKLY_TARGETS } from "@/features/sales/metrics";
export const metadata = { title: "Sales dashboard" };
export default function SalesPage() {
  const metrics = weeklyMetrics(
    activities,
    "Alex Morgan",
    DEMO_WEEK.start,
    DEMO_WEEK.end,
  );
  const goals = [
    {
      label: "Prospected accounts",
      value: metrics.prospected,
      target: WEEKLY_TARGETS.prospected,
      icon: Building2,
    },
    {
      label: "Interactive accounts",
      value: metrics.interactive,
      target: WEEKLY_TARGETS.interactive,
      icon: Handshake,
    },
    {
      label: "Meetings set",
      value: metrics.meetings,
      target: WEEKLY_TARGETS.meetings,
      icon: Video,
    },
  ];
  return (
    <>
      <PageHeader
        eyebrow="SALES WORKSPACE"
        title="Sales dashboard"
        description={`Alex Morgan · Sample reporting week: ${DEMO_WEEK.label}`}
        action={
          <Button asChild variant="outline">
            <Link href="/pipeline">
              View pipeline <ArrowUpRight size={15} />
            </Link>
          </Button>
        }
      />
      <div className="goals-grid">
        {goals.map(({ label, value, target, icon: Icon }) => (
          <Card key={label} className="goal-card">
            <div className="stat-label">
              {label}
              <Icon size={19} />
            </div>
            <div className="goal-value">
              {value}
              <span>/ {target}</span>
            </div>
            <progress value={value} max={target} aria-label={label} />
            <p>{Math.round((value / target) * 100)}% of weekly goal</p>
          </Card>
        ))}
      </div>
      <div className="info-strip">
        Weekly goals are calculated from dated activities and distinct accounts
        or meeting IDs. Sample boundaries use Monday–Sunday, America/Chicago;
        final rules need GTSE confirmation.
      </div>
      <DataTable
        title="Your open opportunities"
        columns={["Opportunity", "Organization", "Stage", "Travelers"]}
        rows={opportunities
          .filter(
            (opportunity) =>
              opportunity.owner === "Alex Morgan" &&
              opportunity.stage !== "Sent to Reservations",
          )
          .map((opportunity) => ({
            id: opportunity.id,
            cells: [
              opportunity.title,
              organizationName(opportunity.organizationId),
              opportunity.stage,
              String(opportunity.travelers),
            ],
          }))}
      />
    </>
  );
}

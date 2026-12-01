import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CircleDollarSign,
  GitBranch,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { financialSummary } from "@/features/bookings/calculations";
import { RevenueChart } from "./revenue-chart";
import {
  activities,
  bookings,
  organizationName,
  organizations,
  opportunities,
} from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export function Overview() {
  const financials = financialSummary(bookings);
  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed",
  );
  const chart = confirmed.map((booking) => ({
    name: booking.id,
    revenue: booking.revenueCents,
    costs: booking.supplierCostsCents.reduce((sum, amount) => sum + amount, 0),
  }));
  return (
    <>
      <PageHeader
        eyebrow="YOUR BUSINESS, CONNECTED"
        title="Workspace overview"
        description="From the first conversation to an unforgettable experience."
        action={
          <Button asChild variant="outline">
            <Link href="/bookings">
              Reservations log <ArrowUpRight size={15} />
            </Link>
          </Button>
        }
      />
      <div className="welcome-banner">
        <div>
          <Badge className="welcome-badge">
            A shared view. A stronger team.
          </Badge>
          <h2>
            Every relationship.
            <br />
            One connected journey.
          </h2>
          <p>Keep sales moving and experiences on track, together.</p>
          <Link href="/sales">
            Explore the Sales workspace <ArrowRight size={16} />
          </Link>
        </div>
        <div className="journey" aria-hidden="true">
          <div>
            <Building2 size={20} />
            <span>Connect</span>
          </div>
          <span className="journey-line" />
          <div>
            <GitBranch size={20} />
            <span>Qualify</span>
          </div>
          <span className="journey-line" />
          <div className="journey-destination">
            <CalendarDays size={20} />
            <span>Experience</span>
          </div>
        </div>
      </div>
      <div className="section-heading">
        <h2>At a glance</h2>
        <span className="muted small">Sample portfolio · USD</span>
      </div>
      <div className="stats-grid">
        <StatCard
          title="Organizations"
          value={organizations.length}
          detail="Across your shared directory"
          icon={Building2}
        />
        <StatCard
          title="Open opportunities"
          value={
            opportunities.filter(
              (opportunity) => opportunity.stage !== "Sent to Reservations",
            ).length
          }
          detail="Relationships moving forward"
          icon={GitBranch}
        />
        <StatCard
          title="Active bookings"
          value={
            bookings.filter((booking) => booking.status !== "Cancelled").length
          }
          detail={`${confirmed.length} confirmed experiences`}
          icon={CalendarDays}
        />
        <StatCard
          title="Confirmed revenue"
          value={currency(financials.revenueCents)}
          detail="Confirmed sample bookings only"
          icon={CircleDollarSign}
        />
      </div>
      <div className="dashboard-grid">
        <Card>
          <div className="card-heading">
            <div>
              <h2>Revenue & supplier costs</h2>
              <p>Confirmed bookings in the sample portfolio</p>
            </div>
            <Badge>USD</Badge>
          </div>
          <RevenueChart data={chart} />
        </Card>
        <Card>
          <div className="card-heading">
            <div>
              <h2>Recent conversations</h2>
              <p>The latest from your sales team</p>
            </div>
            <Link
              href="/activities"
              className="icon-link"
              aria-label="View outreach and meetings"
            >
              <ArrowUpRight size={19} />
            </Link>
          </div>
          <div className="activity-feed">
            {activities
              .slice(-4)
              .reverse()
              .map((activity) => (
                <div className="activity-item" key={activity.id}>
                  <span className="activity-dot" />
                  <div>
                    <strong>{organizationName(activity.organizationId)}</strong>
                    <p>{activity.summary}</p>
                    <span>
                      {activity.owner} · {activity.channel}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
      <div className="section-heading">
        <h2>Pick up where the team left off</h2>
        <Link href="/bookings">
          All inquiries <ArrowRight size={14} />
        </Link>
      </div>
      <div className="booking-preview-grid">
        {bookings.slice(0, 3).map((booking) => (
          <Link
            href={`/bookings/${booking.id}`}
            className="card booking-preview"
            key={booking.id}
          >
            <div>
              <span className="muted small">{booking.id}</span>
              <Badge
                className={
                  booking.status === "Confirmed" ? "badge-confirmed" : ""
                }
              >
                {booking.status}
              </Badge>
            </div>
            <h3>{booking.event}</h3>
            <p>{organizationName(booking.organizationId)}</p>
            <footer>
              <span>
                {booking.destination} · {booking.travelers} travelers
              </span>
              <ArrowUpRight size={16} />
            </footer>
          </Link>
        ))}
      </div>
    </>
  );
}

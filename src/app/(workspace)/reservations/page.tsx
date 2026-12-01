import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table";
import { bookings, organizationName } from "@/lib/mock-data";
export const metadata = { title: "Operations dashboard" };
export default function ReservationsPage() {
  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed",
  );
  const pending = bookings.filter(
    (booking) =>
      booking.status !== "Confirmed" && booking.status !== "Cancelled",
  );
  return (
    <>
      <PageHeader
        eyebrow="RESERVATIONS WORKSPACE"
        title="Operations dashboard"
        description="Keep every detail moving, from qualified request to ready for travel."
        action={
          <Button asChild variant="outline">
            <Link href="/bookings">
              View reservations log <ArrowUpRight size={15} />
            </Link>
          </Button>
        }
      />
      <div className="goals-grid">
        <StatCard
          title="Open requests"
          value={pending.length}
          detail="Awaiting qualification or confirmation"
          icon={ClipboardList}
        />
        <StatCard
          title="Confirmed experiences"
          value={confirmed.length}
          detail="Upcoming sample bookings"
          icon={CalendarCheck}
        />
        <StatCard
          title="Confirmed travelers"
          value={confirmed.reduce((sum, booking) => sum + booking.travelers, 0)}
          detail="Across confirmed experiences"
          icon={Users}
        />
      </div>
      <DataTable
        title="Requests to move forward"
        columns={[
          "Booking",
          "Organization",
          "Experience",
          "Status",
          "Assigned to",
          "Last updated",
        ]}
        rows={pending.map((booking) => ({
          id: booking.id,
          href: `/bookings/${booking.id}`,
          cells: [
            booking.id,
            organizationName(booking.organizationId),
            booking.event,
            booking.status,
            booking.owner,
            booking.updatedAt,
          ],
        }))}
      />
      <div className="info-strip">
        Each sample request has an assigned Reservations owner and a
        last-updated date. Automated reminders and service confirmations are
        planned.
      </div>
    </>
  );
}

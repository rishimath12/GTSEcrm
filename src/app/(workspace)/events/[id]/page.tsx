import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, ClipboardList, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { RecordSections } from "@/components/shared/record-sections";
import { StatCard } from "@/components/shared/stat-card";
import { bookings, events, organizations } from "@/lib/mock-data";
import { getEventAttendance } from "@/features/events/event-inquiries";
import { displayDate } from "@/features/records/reservation-records";
import type { RecordSection } from "@/features/records/fields";

export function generateStaticParams() {
  return events.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = events.find((item) => item.id === id);
  return { title: event ? `${event.name} · Event details` : "Event not found" };
}

export default async function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = events.find((item) => item.id === id);
  if (!event) notFound();
  const attendance = getEventAttendance(event.id, bookings);
  const sections: RecordSection[] = [
    {
      title: "Event information",
      fields: [
        { key: "category", label: "Category" },
        { key: "date", label: "Event date" },
        ...(event.endDate ? [{ key: "endDate", label: "End date" }] : []),
        ...(event.sport ? [{ key: "sport", label: "Sport / activity" }] : []),
      ],
    },
    {
      title: "Location & arrangements",
      fields: [
        { key: "venue", label: "Venue" },
        { key: "destination", label: "Destination" },
        ...(event.notes ? [{ key: "notes", label: "Planning notes" }] : []),
      ],
    },
  ];
  return (
    <>
      <Link className="record-back-link" href="/events">
        Events
      </Link>
      <PageHeader
        eyebrow="EVENT DETAILS"
        title={event.name}
        description={
          event.description ?? "Event information and linked travel inquiries."
        }
      />
      <RecordSections
        sections={sections}
        values={{
          category: event.category,
          date: displayDate(event.date),
          endDate: displayDate(event.endDate),
          sport: event.sport ?? "",
          venue: event.venue,
          destination: event.destination,
          notes: event.notes ?? "",
        }}
      />
      <div className="goals-grid event-attendance-summary">
        <StatCard
          title="Linked inquiries"
          value={attendance.inquiries.length}
          detail={`${attendance.confirmedCount} confirmed · ${attendance.cancelledCount} cancelled`}
          icon={ClipboardList}
        />
        <StatCard
          title="Confirmed passengers"
          value={attendance.confirmedPassengers}
          detail="Only confirmed inquiries are counted"
          icon={Users}
        />
        <StatCard
          title="Pending inquiries"
          value={attendance.pendingCount}
          detail="Requests awaiting confirmation"
          icon={CalendarCheck}
        />
      </div>
      <DataTable
        title="Linked inquiries & groups"
        recordTable
        columns={[
          "Inquiry #",
          "Agency / client",
          "Agent / contact",
          "Proposal status",
          "Passengers",
          "Travel date",
          "Reservations owner",
        ]}
        rows={attendance.inquiries.map((inquiry) => {
          const agency = organizations.find(
            (org) => org.id === inquiry.organizationId,
          );
          return {
            id: inquiry.id,
            href: `/bookings/${inquiry.id}`,
            cells: [
              inquiry.id,
              agency?.name ?? "",
              inquiry.reservationLog?.agentName ?? agency?.contact ?? "",
              inquiry.status,
              String(inquiry.travelers),
              displayDate(inquiry.departure),
              inquiry.owner,
            ],
            searchText: [
              inquiry.reservationLog?.agentEmail ?? agency?.email,
              agency?.contactDetails?.country,
            ]
              .filter(Boolean)
              .join(" "),
          };
        })}
        emptyMessage="No inquiries are linked to this event yet."
      />
      <p className="page-note">
        Select an inquiry number to open its complete reservation. Pending and
        cancelled inquiries are shown with their statuses; they are not counted
        as confirmed travelers.
      </p>
    </>
  );
}

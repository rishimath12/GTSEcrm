import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { bookings, events } from "@/lib/mock-data";
import { getEventAttendance } from "@/features/events/event-inquiries";
import { displayDate } from "@/features/records/reservation-records";
export const metadata = { title: "Events" };
export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SHARED DIRECTORY"
        title="Events"
        description="Sports, concerts, corporate gatherings, and more. Open an event to see its details and linked travel inquiries."
      />
      <DataTable
        title="Event directory"
        columns={[
          "Event",
          "Category",
          "Event date",
          "Destination",
          "Linked inquiries",
          "Confirmed passengers",
        ]}
        recordTable
        rows={events.map((event) => {
          const attendance = getEventAttendance(event.id, bookings);
          return {
            id: event.id,
            href: `/events/${event.id}`,
            cells: [
              event.name,
              event.category,
              displayDate(event.date),
              event.destination,
              String(attendance.inquiries.length),
              String(attendance.confirmedPassengers),
            ],
            searchText: [
              event.venue,
              event.sport,
              event.description,
              event.notes,
            ]
              .filter(Boolean)
              .join(" "),
          };
        })}
      />
      <p className="page-note">
        Select an event name to view the agencies, passengers, statuses, and
        staff linked to it. Event dates and venues are fictional sample data.
      </p>
    </>
  );
}

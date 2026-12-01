import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { events } from "@/lib/mock-data";
export const metadata = { title: "Sports events" };
export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SHARED DIRECTORY"
        title="Sports events"
        description="A starting point for planning the next memorable experience."
      />
      <DataTable
        title="Event directory"
        columns={[
          "Event",
          "Sport",
          "Sample start date",
          "Venue",
          "Destination",
        ]}
        rows={events.map((event) => ({
          id: event.name,
          cells: [
            event.name,
            event.sport,
            event.date,
            event.venue,
            event.destination,
          ],
        }))}
      />
      <p className="page-note">
        Fictional planning fixtures; event dates and availability have not been
        verified.
      </p>
    </>
  );
}

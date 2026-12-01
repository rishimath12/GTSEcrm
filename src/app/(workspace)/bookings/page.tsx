import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { bookingCategory } from "@/features/bookings/calculations";
import { bookings, organizationName } from "@/lib/mock-data";
export const metadata = { title: "Booking log" };
export default function BookingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="RESERVATIONS WORKSPACE"
        title="Booking log"
        description="One connected record for the client, experience, and responsible teammate."
      />
      <DataTable
        title="All bookings"
        columns={[
          "Booking ID",
          "Organization",
          "Experience",
          "Destination",
          "Travelers",
          "Category",
          "Status",
          "Owner",
          "Last updated",
        ]}
        rows={bookings.map((booking) => ({
          id: booking.id,
          cells: [
            booking.id,
            organizationName(booking.organizationId),
            booking.event,
            booking.destination,
            String(booking.travelers),
            bookingCategory(booking.travelers),
            booking.status,
            booking.owner,
            booking.updatedAt,
          ],
        }))}
      />
      <p className="page-note">
        Leisure: 9 or fewer travelers. M.I.C.E: 10 or more. Dates and event
        names are illustrative.
      </p>
    </>
  );
}

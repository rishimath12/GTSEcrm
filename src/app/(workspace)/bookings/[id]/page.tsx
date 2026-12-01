import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import {
  ExistingRecordDetails,
  RecordSections,
} from "@/components/shared/record-sections";
import { reservationSections } from "@/features/records/fields";
import {
  reservationValues,
  displayDate,
  displayMoney,
} from "@/features/records/reservation-records";
import { bookings, events } from "@/lib/mock-data";
import { bookingCategory } from "@/features/bookings/calculations";

export const metadata = { title: "Inquiry details" };
export function generateStaticParams() {
  return bookings.map(({ id }) => ({ id }));
}

export default async function InquiryDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const booking = bookings.find((item) => item.id === id);
  if (!booking) notFound();
  const values = reservationValues(booking);
  const linkedEvent = events.find((event) => event.id === booking.eventId);
  return (
    <>
      <Link className="record-back-link" href="/bookings">
        Reservations log
      </Link>
      <PageHeader
        eyebrow={`${booking.status.toUpperCase()} · INQUIRY DETAILS`}
        title={`Inquiry ${booking.id}`}
        description={booking.event}
        action={
          <Button asChild variant="outline">
            <Link href="/bookings?view=full">Full table view</Link>
          </Button>
        }
      />
      <div className="record-context">
        <Link href={`/accounts/${booking.organizationId}`}>
          {values.agencyName}
        </Link>
        <span>{booking.travelers} passengers</span>
        <span>{booking.destination}</span>
        {linkedEvent && (
          <Link href={`/events/${linkedEvent.id}`}>
            Event: {linkedEvent.name}
          </Link>
        )}
      </div>
      <RecordSections sections={reservationSections} values={values} />
      <ExistingRecordDetails
        values={{
          "Reservations owner": booking.owner,
          "Last updated": displayDate(booking.updatedAt),
          Destination: booking.destination,
          "Traveler category": bookingCategory(booking.travelers),
          "Supplier cost entries": booking.supplierCostsCents
            .map(displayMoney)
            .join("; "),
        }}
      />
      <p className="page-note">
        Financial figures are displayed as supplied. Separate cost entries are
        retained without calculating a total, UTILIDAD, or NET % for this log.
      </p>
    </>
  );
}

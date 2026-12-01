import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { reservationFields } from "@/features/records/fields";
import {
  reservationCompactColumns,
  reservationRows,
} from "@/features/records/reservation-records";

export const metadata = { title: "Reservations log" };

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const full = (await searchParams).view === "full";
  return (
    <>
      <PageHeader
        eyebrow="RESERVATIONS WORKSPACE"
        title="Reservations log"
        description="One record per inquiry. Select an inquiry number to see the complete reservation."
      />
      <DataTable
        key={String(full)}
        title="All inquiries"
        columns={reservationCompactColumns}
        fullColumns={reservationFields.map((field) => field.label)}
        fullDescriptions={reservationFields.map((field) => field.description)}
        rows={reservationRows}
        initialFullView={full}
      />
      <p className="page-note">
        The full table preserves all 23 client columns. Financial figures are
        displayed as supplied; UTILIDAD and NET % are not calculated. Missing
        values remain blank.
      </p>
    </>
  );
}

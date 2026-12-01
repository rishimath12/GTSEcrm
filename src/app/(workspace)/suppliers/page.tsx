import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { directoryFields } from "@/features/records/fields";
import {
  supplierRecords,
  directoryCompactColumns,
  directoryRows,
} from "@/features/records/directory-records";

export const metadata = { title: "Suppliers & partners" };

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const full = (await searchParams).view === "full";
  return (
    <>
      <PageHeader
        eyebrow="RESERVATIONS WORKSPACE"
        title="Suppliers & partners"
        description="Open a partner to see their contact details, location, notes, and company description."
      />
      <DataTable
        key={String(full)}
        title="Supplier directory"
        columns={directoryCompactColumns}
        fullColumns={directoryFields.map((field) => field.label)}
        rows={directoryRows(supplierRecords)}
        initialFullView={full}
      />
      <p className="page-note">
        The full table keeps the same 11 columns as the client directory.
        Existing supplier categories and other CRM details remain available
        inside each record.
      </p>
    </>
  );
}

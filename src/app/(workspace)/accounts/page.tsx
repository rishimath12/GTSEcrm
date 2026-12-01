import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { directoryFields } from "@/features/records/fields";
import {
  clientRecords,
  directoryCompactColumns,
  directoryRows,
} from "@/features/records/directory-records";

export const metadata = { title: "Sales client list" };

export default async function AccountsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const full = (await searchParams).view === "full";
  return (
    <>
      <PageHeader
        eyebrow="SALES WORKSPACE"
        title="Sales client list"
        description="Keep the list simple. Open a company for its contacts, notes, and complete details."
      />
      <DataTable
        key={String(full)}
        title="Organization directory"
        columns={directoryCompactColumns}
        fullColumns={directoryFields.map((field) => field.label)}
        rows={directoryRows(clientRecords)}
        initialFullView={full}
      />
      <p className="page-note">
        All 11 client columns are available in the full table and company
        details. Missing fields are blank; this preview still uses fictional
        sample records.
      </p>
    </>
  );
}

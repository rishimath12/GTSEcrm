import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { organizations } from "@/lib/mock-data";
export const metadata = { title: "Accounts & contacts" };
export default function AccountsPage() {
  return (
    <>
      <PageHeader
        eyebrow="SHARED DIRECTORY"
        title="Accounts & contacts"
        description="The organizations, agencies, and people behind every experience."
      />
      <DataTable
        title="Organization directory"
        columns={[
          "Organization",
          "Type",
          "Primary contact",
          "Email",
          "Region",
          "Focus",
          "Source",
          "Sales owner",
        ]}
        rows={organizations.map((org) => ({
          id: org.id,
          cells: [
            org.name,
            org.type,
            org.contact,
            org.email,
            org.region,
            org.focus,
            org.source,
            org.owner,
          ],
        }))}
      />
      <p className="page-note">
        Starter preview: primary contacts are shown alongside their
        organizations. Separate contact records and editing are planned.
      </p>
    </>
  );
}

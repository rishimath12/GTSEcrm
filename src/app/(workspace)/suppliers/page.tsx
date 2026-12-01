import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { suppliers } from "@/lib/mock-data";
export const metadata = { title: "Suppliers" };
export default function SuppliersPage() {
  return (
    <>
      <PageHeader
        eyebrow="RESERVATIONS WORKSPACE"
        title="Suppliers"
        description="The partners who help bring each experience to life."
      />
      <DataTable
        title="Supplier directory"
        columns={["Supplier", "Category", "Location", "Contact", "Language"]}
        rows={suppliers.map((supplier) => ({
          id: supplier.name,
          cells: [
            supplier.name,
            supplier.category,
            supplier.location,
            supplier.contact,
            supplier.language,
          ],
        }))}
      />
    </>
  );
}

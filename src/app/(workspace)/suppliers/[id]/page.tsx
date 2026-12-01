import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import {
  ExistingRecordDetails,
  RecordSections,
} from "@/components/shared/record-sections";
import { directorySections } from "@/features/records/fields";
import { supplierRecords } from "@/features/records/directory-records";

export const metadata = { title: "Supplier / partner details" };
export function generateStaticParams() {
  return supplierRecords.map(({ id }) => ({ id }));
}

export default async function SupplierDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = supplierRecords.find((item) => item.id === id);
  if (!record) notFound();
  return (
    <>
      <Link className="record-back-link" href="/suppliers">
        Suppliers & partners
      </Link>
      <PageHeader
        eyebrow="SUPPLIER / PARTNER DETAILS"
        title={record.name}
        description="All partner fields, with the existing supplier information kept alongside them."
        action={
          <Button asChild variant="outline">
            <Link href="/suppliers?view=full">Full table view</Link>
          </Button>
        }
      />
      <RecordSections sections={directorySections} values={record.values} />
      <ExistingRecordDetails values={record.existingFields} />
    </>
  );
}

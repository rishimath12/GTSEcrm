import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import {
  ExistingRecordDetails,
  RecordSections,
} from "@/components/shared/record-sections";
import { directorySections } from "@/features/records/fields";
import { clientRecords } from "@/features/records/directory-records";

export const metadata = { title: "Client details" };
export function generateStaticParams() {
  return clientRecords.map(({ id }) => ({ id }));
}

export default async function ClientDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = clientRecords.find((item) => item.id === id);
  if (!record) notFound();
  return (
    <>
      <Link className="record-back-link" href="/accounts">
        Sales client list
      </Link>
      <PageHeader
        eyebrow="CLIENT DETAILS"
        title={record.name}
        description="Company, contact, and notes together in one complete record."
        action={
          <Button asChild variant="outline">
            <Link href="/accounts?view=full">Full table view</Link>
          </Button>
        }
      />
      <RecordSections sections={directorySections} values={record.values} />
      <ExistingRecordDetails values={record.existingFields} />
    </>
  );
}

import { PageHeader } from "@/components/shared/page-header";
import { DataTable } from "@/components/shared/data-table";
import { activities, organizationName } from "@/lib/mock-data";
export const metadata = { title: "Outreach & meetings" };
export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="SALES WORKSPACE"
        title="Outreach & meetings"
        description="A shared history of introductions, conversations, and next steps."
      />
      <DataTable
        title="Activity log"
        columns={[
          "Organization",
          "Type",
          "Channel",
          "Activity date",
          "Owner",
          "Summary",
        ]}
        rows={activities.map((activity) => ({
          id: activity.id,
          cells: [
            organizationName(activity.organizationId),
            activity.kind,
            activity.channel,
            activity.occurredAt.slice(0, 10),
            activity.owner,
            activity.summary,
          ],
        }))}
      />
    </>
  );
}

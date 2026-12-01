import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { opportunities, organizationName } from "@/lib/mock-data";
import type { OpportunityStage } from "@/types/crm";
export const metadata = { title: "Opportunity pipeline" };
const stages: OpportunityStage[] = [
  "New Prospect",
  "Contacted",
  "Engaged",
  "Meeting Scheduled",
  "Qualified / Opportunity",
  "Sent to Reservations",
];
export default function PipelinePage() {
  return (
    <>
      <PageHeader
        eyebrow="SALES WORKSPACE"
        title="Opportunity pipeline"
        description="Follow each relationship from the first introduction to Reservations."
      />
      <div className="pipeline">
        {stages.map((stage) => (
          <section className="pipeline-column" key={stage}>
            <div className="pipeline-heading">
              <h2>{stage}</h2>
              <Badge>
                {opportunities.filter((item) => item.stage === stage).length}
              </Badge>
            </div>
            {opportunities
              .filter((item) => item.stage === stage)
              .map((item) => (
                <article key={item.id} className="card pipeline-card">
                  <p className="eyebrow">
                    {organizationName(item.organizationId)}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.travelers} travelers</p>
                  <footer>{item.owner}</footer>
                </article>
              ))}
            {!opportunities.some((item) => item.stage === stage) && (
              <p className="pipeline-empty">No opportunities at this stage</p>
            )}
          </section>
        ))}
      </div>
      <p className="page-note">
        Read-only stage preview. Moving stages and the opportunity-to-booking
        handoff will be added with validated server operations.
      </p>
    </>
  );
}

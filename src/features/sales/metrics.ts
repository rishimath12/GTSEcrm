import type { SalesActivity } from "@/types/crm";

export const WEEKLY_TARGETS = {
  prospected: 60,
  interactive: 30,
  meetings: 5,
} as const;

// Boundaries are explicit instants: the caller must resolve the agreed business timezone.
// Meeting occurredAt means booked-at, rather than the scheduled start time.
export function weeklyMetrics(
  activities: SalesActivity[],
  owner: string,
  start: Date,
  endExclusive: Date,
) {
  const eligible = activities.filter((activity) => {
    const time = new Date(activity.occurredAt).getTime();
    return (
      activity.owner === owner &&
      time >= start.getTime() &&
      time < endExclusive.getTime()
    );
  });
  return {
    prospected: new Set(
      eligible
        .filter((a) => a.kind === "outreach")
        .map((a) => a.organizationId),
    ).size,
    interactive: new Set(
      eligible
        .filter((a) => a.kind === "interaction")
        .map((a) => a.organizationId),
    ).size,
    meetings: new Set(
      eligible
        .filter(
          (a) =>
            a.kind === "meeting" && a.status !== "cancelled" && a.meetingId,
        )
        .map((a) => a.meetingId),
    ).size,
  };
}

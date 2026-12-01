import { describe, expect, it } from "vitest";
import type { SalesActivity } from "@/types/crm";
import { weeklyMetrics } from "./metrics";

const start = new Date("2026-11-09T00:00:00-06:00");
const end = new Date("2026-11-16T00:00:00-06:00");
const activity: SalesActivity = {
  id: "a1",
  organizationId: "org1",
  owner: "alex",
  kind: "outreach",
  channel: "Email",
  occurredAt: "2026-11-10T12:00:00-06:00",
  summary: "Test",
};

describe("weekly sales KPIs", () => {
  it("deduplicates accounts independently for prospecting and interaction", () => {
    const records = [
      activity,
      { ...activity, id: "a2" },
      { ...activity, id: "a3", kind: "interaction" as const },
      { ...activity, id: "a4", kind: "interaction" as const },
    ];
    expect(weeklyMetrics(records, "alex", start, end)).toEqual({
      prospected: 1,
      interactive: 1,
      meetings: 0,
    });
  });
  it("filters by owner and uses inclusive start and exclusive end", () => {
    const records = [
      { ...activity, occurredAt: start.toISOString() },
      { ...activity, organizationId: "org2", occurredAt: end.toISOString() },
      { ...activity, organizationId: "org3", owner: "taylor" },
      { ...activity, occurredAt: "2026-11-08T23:59:59-06:00" },
    ];
    expect(weeklyMetrics(records, "alex", start, end).prospected).toBe(1);
  });
  it("deduplicates rescheduled meeting IDs and excludes cancelled or unidentified meetings", () => {
    const meeting: SalesActivity = {
      ...activity,
      kind: "meeting",
      meetingId: "m1",
      status: "scheduled",
    };
    expect(
      weeklyMetrics(
        [
          meeting,
          { ...meeting, id: "rescheduled" },
          { ...meeting, meetingId: "m2", status: "cancelled" },
          { ...meeting, meetingId: undefined },
        ],
        "alex",
        start,
        end,
      ).meetings,
    ).toBe(1);
  });
});

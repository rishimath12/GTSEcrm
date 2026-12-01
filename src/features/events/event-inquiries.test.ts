import { describe, expect, it } from "vitest";
import { bookings } from "@/lib/mock-data";
import { getEventAttendance } from "./event-inquiries";

describe("event inquiry links and attendance", () => {
  it("uses the event reference and keeps matching cities or names separate", () => {
    const samePlace = {
      ...bookings[0],
      id: "different-event",
      eventId: "other-event",
    };
    const renamed = { ...bookings[0], event: "Renamed event" };
    const attendance = getEventAttendance("event-miami-race", [
      renamed,
      samePlace,
    ]);
    expect(attendance.inquiries.map(({ id }) => id)).toEqual(["GT-1001"]);
    expect(attendance.confirmedPassengers).toBe(18);
  });

  it("keeps pending and cancelled inquiries visible without counting their passengers as confirmed", () => {
    const attendance = getEventAttendance("event-miami-race", [
      bookings[0],
      { ...bookings[0], id: "pending", status: "Proposal Sent", travelers: 40 },
      { ...bookings[0], id: "cancelled", status: "Cancelled", travelers: 50 },
    ]);
    expect(attendance.inquiries).toHaveLength(3);
    expect(attendance.confirmedCount).toBe(1);
    expect(attendance.pendingCount).toBe(1);
    expect(attendance.cancelledCount).toBe(1);
    expect(attendance.confirmedPassengers).toBe(18);
  });

  it("supports events with no inquiries", () => {
    expect(getEventAttendance("event-austin-music", bookings)).toEqual({
      inquiries: [],
      confirmedCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
      confirmedPassengers: 0,
    });
  });

  it("does not infer a relationship for an inquiry without an event reference", () => {
    expect(
      getEventAttendance("event-miami-race", [
        { ...bookings[0], eventId: undefined },
      ]).inquiries,
    ).toEqual([]);
  });
});

import { describe, expect, it } from "vitest";
import { bookingCategory, financialSummary } from "./calculations";
import type { Booking } from "@/types/crm";

const booking: Booking = {
  id: "test",
  organizationId: "org",
  event: "Test",
  destination: "Test",
  travelers: 9,
  owner: "Owner",
  status: "Confirmed",
  departure: "2027-01-01",
  updatedAt: "2026-11-13",
  revenueCents: 100_000,
  supplierCostsCents: [20_000, 30_000],
};

describe("booking classification", () => {
  it("uses the client's 9/10 traveler boundary", () => {
    expect(bookingCategory(9)).toBe("Leisure");
    expect(bookingCategory(10)).toBe("M.I.C.E");
  });
  it.each([0, -1, 1.5, NaN])(
    "rejects invalid traveler count %s",
    (travelers) => {
      expect(() => bookingCategory(travelers)).toThrow();
    },
  );
});
describe("confirmed-booking financials", () => {
  it("sums multiple cost items and excludes unconfirmed and cancelled revenue", () => {
    expect(
      financialSummary([
        booking,
        { ...booking, status: "Proposal Sent" },
        { ...booking, status: "Cancelled" },
      ]),
    ).toEqual({
      revenueCents: 100_000,
      supplierCostCents: 50_000,
      grossProfitCents: 50_000,
      grossMargin: 50,
    });
  });
  it("handles zero revenue without dividing by zero", () => {
    expect(
      financialSummary([{ ...booking, revenueCents: 0 }]).grossMargin,
    ).toBe(0);
  });
  it("keeps negative gross profit visible", () => {
    expect(
      financialSummary([{ ...booking, revenueCents: 10_000 }]).grossProfitCents,
    ).toBe(-40_000);
  });
});

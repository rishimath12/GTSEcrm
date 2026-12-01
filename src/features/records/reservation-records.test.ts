import { describe, expect, it } from "vitest";
import { bookings } from "@/lib/mock-data";
import {
  displayDate,
  reservationValues,
  reservationRows,
} from "./reservation-records";

describe("reservation sheet mapping", () => {
  it("preserves client-supplied financial strings without applying formulas", () => {
    const result = reservationValues({
      ...bookings[0],
      reservationLog: {
        supplierCostToGtse: "EUR 1.234,56 incl. fees",
        totalCostToClient: "$2,345.67",
        utilidad: "Pending client review",
        gtseNetPercentage: "18.75%",
      },
    });
    expect(result.supplierCostToGtse).toBe("EUR 1.234,56 incl. fees");
    expect(result.totalCostToClient).toBe("$2,345.67");
    expect(result.utilidad).toBe("Pending client review");
    expect(result.gtseNetPercentage).toBe("18.75%");
  });
  it("does not invent financial results or business classifications from headcount", () => {
    const result = reservationValues(bookings[0]);
    expect(result.businessType).toBe("");
    expect(result.fitOrGroup).toBe("");
    expect(result.utilidad).toBe("");
    expect(result.gtseNetPercentage).toBe("");
    expect(result.supplierCostToGtse).toBe("");
  });
  it("retains one row and all original columns for every unique inquiry", () => {
    expect(reservationRows.map((row) => row.id)).toEqual(
      bookings.map((booking) => booking.id),
    );
    expect(new Set(reservationRows.map((row) => row.id)).size).toBe(
      reservationRows.length,
    );
    for (const row of reservationRows) expect(row.fullCells).toHaveLength(23);
  });
  it("formats ISO dates and leaves other supplied date strings intact", () => {
    expect(displayDate("2026-12-01")).toBe("12/01/2026");
    expect(displayDate("Date to be confirmed")).toBe("Date to be confirmed");
    expect(displayDate()).toBe("");
  });
});

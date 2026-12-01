import type { Booking } from "@/types/crm";

export function bookingCategory(travelers: number): "Leisure" | "M.I.C.E" {
  if (!Number.isInteger(travelers) || travelers < 1)
    throw new Error("Traveler count must be a positive integer.");
  return travelers <= 9 ? "Leisure" : "M.I.C.E";
}

export function financialSummary(bookings: Booking[]) {
  const confirmed = bookings.filter(
    (booking) => booking.status === "Confirmed",
  );
  const revenueCents = confirmed.reduce(
    (total, booking) => total + booking.revenueCents,
    0,
  );
  const supplierCostCents = confirmed.reduce(
    (total, booking) =>
      total + booking.supplierCostsCents.reduce((sum, cost) => sum + cost, 0),
    0,
  );
  const grossProfitCents = revenueCents - supplierCostCents;
  return {
    revenueCents,
    supplierCostCents,
    grossProfitCents,
    grossMargin: revenueCents > 0 ? (grossProfitCents / revenueCents) * 100 : 0,
  };
}

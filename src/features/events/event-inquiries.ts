import type { Booking } from "@/types/crm";

// Link by the event reference, never by destination or a matching event name.
// A proposal is an inquiry, not confirmed attendance.
export function getEventAttendance(
  eventId: string,
  bookings: readonly Booking[],
) {
  const inquiries = bookings.filter((booking) => booking.eventId === eventId);
  const confirmed = inquiries.filter(
    (booking) => booking.status === "Confirmed",
  );
  const pending = inquiries.filter(
    (booking) =>
      booking.status !== "Confirmed" && booking.status !== "Cancelled",
  );
  const cancelled = inquiries.filter(
    (booking) => booking.status === "Cancelled",
  );
  return {
    inquiries,
    confirmedCount: confirmed.length,
    pendingCount: pending.length,
    cancelledCount: cancelled.length,
    confirmedPassengers: confirmed.reduce(
      (total, booking) => total + booking.travelers,
      0,
    ),
  };
}

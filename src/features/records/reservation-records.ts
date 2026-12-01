import { bookings, organizations, opportunities } from "@/lib/mock-data";
import type { Booking } from "@/types/crm";
import { bookingCategory } from "@/features/bookings/calculations";
import { reservationFields, type FieldValues } from "./fields";

export function displayDate(value?: string) {
  if (!value) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const [year, month, day] = value.split("-");
  return `${month}/${day}/${year}`;
}

export function displayMoney(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
}

export function reservationValues(booking: Booking): FieldValues {
  const agency = organizations.find((org) => org.id === booking.organizationId);
  const opportunity = opportunities.find(
    (item) => item.id === booking.opportunityId,
  );
  const sheet = booking.reservationLog;
  return {
    inquiryNumber: booking.id,
    inquiryDate: displayDate(sheet?.inquiryDate),
    advisor: sheet?.advisor ?? opportunity?.owner ?? "",
    proposalStatus: booking.status,
    bookingDate: displayDate(sheet?.bookingDate),
    invoiceNumber: sheet?.invoiceNumber ?? "",
    executionDate: displayDate(booking.departure),
    agencyName: agency?.name ?? "",
    agencyCountry:
      sheet?.agencyCountry ?? agency?.contactDetails?.country ?? "",
    agencyCity: sheet?.agencyCity ?? agency?.contactDetails?.stateCity ?? "",
    agentName: sheet?.agentName ?? agency?.contact ?? "",
    agentEmail: sheet?.agentEmail ?? agency?.email ?? "",
    businessType: sheet?.businessType ?? "",
    fitOrGroup: sheet?.fitOrGroup ?? "",
    serviceDescription: sheet?.serviceDescription ?? "",
    serviceTypeOrName: sheet?.serviceTypeOrName ?? booking.event,
    eventCity: sheet?.eventCity ?? "",
    quantity: String(booking.travelers),
    supplierName: sheet?.supplierName ?? "",
    supplierCostToGtse: sheet?.supplierCostToGtse ?? "",
    totalCostToClient:
      sheet?.totalCostToClient ?? displayMoney(booking.revenueCents),
    utilidad: sheet?.utilidad ?? "",
    gtseNetPercentage: sheet?.gtseNetPercentage ?? "",
  };
}

export const reservationCompactColumns = [
  "Inquiry #",
  "Agency",
  "Advisor",
  "Proposal status",
  "Event / travel date",
  "Service",
  "Tickets / passengers",
];
const compactKeys = [
  "inquiryNumber",
  "agencyName",
  "advisor",
  "proposalStatus",
  "executionDate",
  "serviceTypeOrName",
  "quantity",
];

export const reservationRows = bookings.map((booking) => {
  const values = reservationValues(booking);
  return {
    id: booking.id,
    href: `/bookings/${booking.id}`,
    cells: compactKeys.map((key) => values[key]),
    fullCells: reservationFields.map((field) => values[field.key]),
    searchText: [
      booking.destination,
      booking.owner,
      booking.updatedAt,
      bookingCategory(booking.travelers),
    ].join(" "),
  };
});

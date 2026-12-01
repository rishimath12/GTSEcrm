export type Role = "sales" | "reservations" | "admin";
export type AccountFocus = "Leisure" | "M.I.C.E" | "Both" | "Unknown";
export type OpportunityStage =
  | "New Prospect"
  | "Contacted"
  | "Engaged"
  | "Meeting Scheduled"
  | "Qualified / Opportunity"
  | "Sent to Reservations";

export interface DirectoryContactDetails {
  firstName: string;
  lastName: string;
  jobTitle?: string;
  whatsapp?: string;
  stateCity?: string;
  country?: string;
  language?: string;
  salesNotes?: string;
  companyDescription?: string;
}

// Client-supplied reservation fields. Financial results are supplied values,
// not formulas; business classifications are not inferred from headcount.
export interface ReservationLogDetails {
  inquiryDate?: string;
  advisor?: string;
  bookingDate?: string;
  invoiceNumber?: string;
  agencyCountry?: string;
  agencyCity?: string;
  agentName?: string;
  agentEmail?: string;
  businessType?: string;
  fitOrGroup?: string;
  serviceDescription?: string;
  serviceTypeOrName?: string;
  eventCity?: string;
  supplierName?: string;
  supplierCostToGtse?: string;
  totalCostToClient?: string;
  utilidad?: string;
  gtseNetPercentage?: string;
}

export interface Organization {
  id: string;
  name: string;
  type: "Agency" | "Company" | "Direct client";
  contact: string;
  email: string;
  region: string;
  focus: AccountFocus;
  source: string;
  owner: string;
  contactDetails?: DirectoryContactDetails;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  location: string;
  contact: string;
  language: string;
  email?: string;
  contactDetails?: DirectoryContactDetails;
}

export interface Opportunity {
  id: string;
  organizationId: string;
  title: string;
  stage: OpportunityStage;
  travelers: number;
  owner: string;
}

export interface Booking {
  // This is the unique inquiry reference. One fixture/row represents one inquiry.
  id: string;
  organizationId: string;
  opportunityId?: string;
  event: string;
  eventId?: string;
  destination: string;
  travelers: number;
  owner: string;
  status:
    | "New Inquiry"
    | "Preparing Experience"
    | "Proposal Sent"
    | "Confirmed"
    | "Cancelled";
  departure: string;
  updatedAt: string;
  revenueCents: number;
  supplierCostsCents: number[];
  reservationLog?: ReservationLogDetails;
}

export interface CrmEvent {
  id: string;
  name: string;
  category: string;
  date: string;
  endDate?: string;
  venue: string;
  destination: string;
  description?: string;
  notes?: string;
  sport?: string;
}

export interface SalesActivity {
  id: string;
  organizationId: string;
  owner: string;
  kind: "outreach" | "interaction" | "meeting";
  channel: string;
  occurredAt: string;
  summary: string;
  meetingId?: string;
  status?: "scheduled" | "completed" | "cancelled" | "no-show";
}

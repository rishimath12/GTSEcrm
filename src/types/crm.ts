export type Role = "sales" | "reservations" | "admin";
export type AccountFocus = "Leisure" | "M.I.C.E" | "Both" | "Unknown";
export type OpportunityStage =
  | "New Prospect"
  | "Contacted"
  | "Engaged"
  | "Meeting Scheduled"
  | "Qualified / Opportunity"
  | "Sent to Reservations";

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
  id: string;
  organizationId: string;
  opportunityId?: string;
  event: string;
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

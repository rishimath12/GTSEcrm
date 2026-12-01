import { organizations, suppliers } from "@/lib/mock-data";
import type { DirectoryContactDetails } from "@/types/crm";
import { directoryFields, type FieldValues } from "./fields";

export interface DirectoryRecord {
  id: string;
  href: string;
  name: string;
  values: FieldValues;
  existingFields: FieldValues;
}

function valuesFor(
  name: string,
  email: string | undefined,
  contact: string,
  details?: DirectoryContactDetails,
): FieldValues {
  return {
    company: name,
    firstName: details?.firstName ?? "",
    lastName: details?.lastName ?? "",
    jobTitle: details?.jobTitle ?? "",
    email: email ?? "",
    whatsapp: details?.whatsapp ?? "",
    stateCity: details?.stateCity ?? "",
    country: details?.country ?? "",
    language: details?.language ?? "",
    salesNotes: details?.salesNotes ?? "",
    companyDescription: details?.companyDescription ?? "",
    contact,
    location: [details?.stateCity, details?.country].filter(Boolean).join(", "),
  };
}

export const clientRecords: DirectoryRecord[] = organizations.map((org) => ({
  id: org.id,
  href: `/accounts/${org.id}`,
  name: org.name,
  values: valuesFor(org.name, org.email, org.contact, org.contactDetails),
  existingFields: {
    "Organization type": org.type,
    "Account focus": org.focus,
    "Acquisition source": org.source,
    "Sales owner": org.owner,
    "Original region": org.region,
    "Primary contact": org.contact,
  },
}));

export const supplierRecords: DirectoryRecord[] = suppliers.map((supplier) => ({
  id: supplier.id,
  href: `/suppliers/${supplier.id}`,
  name: supplier.name,
  values: valuesFor(
    supplier.name,
    supplier.email,
    supplier.contact,
    supplier.contactDetails,
  ),
  existingFields: {
    "Supplier category": supplier.category,
    "Original location": supplier.location,
    "Original language": supplier.language,
    "Primary contact": supplier.contact,
  },
}));

export const directoryCompactColumns = [
  "Company",
  "Contact",
  "Job title",
  "Email",
  "WhatsApp",
  "Location",
  "ENG / SPA",
];
const compactKeys = [
  "company",
  "contact",
  "jobTitle",
  "email",
  "whatsapp",
  "location",
  "language",
];

export function directoryRows(records: DirectoryRecord[]) {
  return records.map((record) => ({
    id: record.id,
    href: record.href,
    cells: compactKeys.map((key) => record.values[key]),
    fullCells: directoryFields.map((field) => record.values[field.key]),
    searchText: Object.values(record.existingFields).join(" "),
  }));
}

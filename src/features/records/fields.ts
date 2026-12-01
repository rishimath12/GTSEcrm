export interface RecordField {
  key: string;
  label: string;
  description?: string;
}

// Preserve the client's column labels and original order in the full table.
export const directoryFields: RecordField[] = [
  { key: "company", label: "COMPANY" },
  { key: "firstName", label: "FIRST NAME" },
  { key: "lastName", label: "LAST NAME" },
  { key: "jobTitle", label: "JOB TITLE" },
  { key: "email", label: "EMAIL ADDRESS" },
  { key: "whatsapp", label: "WHATSAPP" },
  { key: "stateCity", label: "STATE / CITY" },
  { key: "country", label: "COUNTRY" },
  { key: "language", label: "ENG / SPA" },
  { key: "salesNotes", label: "SALES NOTES" },
  { key: "companyDescription", label: "Description of the Company (AI)" },
];

export const reservationFields: RecordField[] = [
  {
    key: "inquiryNumber",
    label: "Inquiry #",
    description: "Consecutivo de venta",
  },
  {
    key: "inquiryDate",
    label: "DATE OF INQUIRY - Month/ Day / Year",
    description: "Fecha de solicitud",
  },
  { key: "advisor", label: "ADVISOR", description: "Asesor" },
  { key: "proposalStatus", label: "Proposal Status", description: "Estado" },
  {
    key: "bookingDate",
    label: "DATE OF BOOKING - Month/ Day / Year",
    description: "Fecha de reserva y pago",
  },
  {
    key: "invoiceNumber",
    label: "GTSE Invoice Number",
    description: "Referencia",
  },
  {
    key: "executionDate",
    label: "Execution Date for Event or Travel - Month/ Day / Year",
    description: "Fecha de Viaje",
  },
  { key: "agencyName", label: "Agency Name", description: "Nombre Agencia" },
  {
    key: "agencyCountry",
    label: "Agency Country",
    description: "Pais de la Agencia",
  },
  { key: "agencyCity", label: "Agency City", description: "Ciudad de Agencia" },
  { key: "agentName", label: "Agent Name", description: "Nombre Agente" },
  { key: "agentEmail", label: "Agent Email", description: "Email del Agente" },
  { key: "businessType", label: "Type of Business" },
  { key: "fitOrGroup", label: "FIT OR GROUP" },
  {
    key: "serviceDescription",
    label: "Service Description",
    description: "Descripción del servicio",
  },
  {
    key: "serviceTypeOrName",
    label: "Type of service or name",
    description: "Nombre del deporte o tipo de servicio",
  },
  {
    key: "eventCity",
    label: "CITY OF EVENT",
    description: "Ciudad del Evento",
  },
  { key: "quantity", label: "# OF TICKETS OR PASSENGERS" },
  {
    key: "supplierName",
    label: "Supplier Name",
    description: "Nombre del proveedor (es)",
  },
  {
    key: "supplierCostToGtse",
    label: "Supplier Cost to GTSE (Including any credit card fees etc.)",
    description: "Tarifa NETA",
  },
  {
    key: "totalCostToClient",
    label: "Total Cost to Client",
    description: "Tarifa Ofrecida",
  },
  { key: "utilidad", label: "UTILIDAD" },
  {
    key: "gtseNetPercentage",
    label: "GTSE NET % of price over margin",
    description: "% de Mark up",
  },
];

export type FieldValues = Record<string, string>;

export interface RecordSection {
  title: string;
  fields: RecordField[];
}

export const directorySections: RecordSection[] = [
  {
    title: "Company & location",
    fields: directoryFields.filter((f) =>
      ["company", "stateCity", "country"].includes(f.key),
    ),
  },
  {
    title: "Contact details",
    fields: directoryFields.filter((f) =>
      [
        "firstName",
        "lastName",
        "jobTitle",
        "email",
        "whatsapp",
        "language",
      ].includes(f.key),
    ),
  },
  {
    title: "Notes & company description",
    fields: directoryFields.filter((f) =>
      ["salesNotes", "companyDescription"].includes(f.key),
    ),
  },
];

export const reservationSections: RecordSection[] = [
  {
    title: "Inquiry & ownership",
    fields: reservationFields.filter((f) =>
      ["inquiryNumber", "advisor", "proposalStatus"].includes(f.key),
    ),
  },
  {
    title: "Dates & reference",
    fields: reservationFields.filter((f) =>
      ["inquiryDate", "bookingDate", "invoiceNumber", "executionDate"].includes(
        f.key,
      ),
    ),
  },
  {
    title: "Agency & agent",
    fields: reservationFields.filter((f) =>
      [
        "agencyName",
        "agencyCountry",
        "agencyCity",
        "agentName",
        "agentEmail",
      ].includes(f.key),
    ),
  },
  {
    title: "Business classification",
    fields: reservationFields.filter((f) =>
      ["businessType", "fitOrGroup"].includes(f.key),
    ),
  },
  {
    title: "Service & supplier",
    fields: reservationFields.filter((f) =>
      [
        "serviceDescription",
        "serviceTypeOrName",
        "eventCity",
        "quantity",
        "supplierName",
      ].includes(f.key),
    ),
  },
  {
    title: "Financial figures",
    fields: reservationFields.filter((f) =>
      [
        "supplierCostToGtse",
        "totalCostToClient",
        "utilidad",
        "gtseNetPercentage",
      ].includes(f.key),
    ),
  },
];

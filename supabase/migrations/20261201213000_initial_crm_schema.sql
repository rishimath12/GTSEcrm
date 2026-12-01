-- CRM foundation only. Role policies and application sign-in follow separately.
-- There are deliberately no browser read/write grants or permissive RLS policies.

create schema crm_private;
revoke all on schema crm_private from public, anon, authenticated;

-- Original rows may contain financial information. Keep them outside the API
-- schemas instead of hiding that information in a publicly readable JSON field.
create table crm_private.source_rows (
  id uuid primary key default gen_random_uuid(),
  source_name text not null,
  sheet_name text not null,
  row_number bigint not null check (row_number > 0),
  original_values jsonb not null check (jsonb_typeof(original_values) = 'object'),
  imported_at timestamptz not null default now(),
  unique (source_name, sheet_name, row_number)
);

create function crm_private.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create table public.staff_members (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  display_name text not null check (length(btrim(display_name)) > 0),
  email text,
  role text not null default 'sales' check (role in ('sales', 'reservations', 'management', 'admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on column public.staff_members.role is 'Protected staff metadata; not user-editable. Access policies are implemented in the authentication phase.';

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  company text not null check (length(btrim(company)) > 0),
  organization_type text check (organization_type in ('Agency', 'Company', 'Direct client')),
  state_city text,
  country text,
  region text,
  account_focus text not null default 'Unknown' check (account_focus in ('Leisure', 'M.I.C.E', 'Both', 'Unknown')),
  acquisition_source text,
  assigned_sales_owner_id uuid references public.staff_members(id),
  supplier_category text,
  sales_notes text,
  company_description text,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- One company can be a client, a supplier, a partner, or several of these.
create table public.organization_roles (
  organization_id uuid not null references public.organizations(id),
  directory_role text not null check (directory_role in ('client', 'supplier', 'partner')),
  created_at timestamptz not null default now(),
  primary key (organization_id, directory_role)
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  organization_id uuid not null references public.organizations(id),
  first_name text,
  last_name text,
  job_title text,
  email_address text,
  whatsapp text,
  state_city text,
  country text,
  language text,
  sales_notes text,
  is_primary boolean not null default false,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, organization_id)
);
create unique index contacts_one_primary_per_company on public.contacts (organization_id) where is_primary;
comment on column public.contacts.whatsapp is 'Text preserves international prefixes and leading zeros.';
comment on column public.contacts.language is 'Original ENG / SPA value; not restricted to an assumed language enum.';

create table public.events (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  name text not null check (length(btrim(name)) > 0),
  category text,
  activity text,
  starts_on date,
  ends_on date,
  venue text,
  destination text,
  description text,
  planning_notes text,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);
comment on table public.events is 'All event categories, including sports, concerts, conferences and corporate travel.';

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  organization_id uuid not null references public.organizations(id),
  contact_id uuid,
  sales_owner_id uuid references public.staff_members(id),
  event_id uuid references public.events(id),
  title text not null check (length(btrim(title)) > 0),
  stage text not null default 'New Prospect',
  expected_travelers integer check (expected_travelers >= 0),
  notes text,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, organization_id),
  foreign key (contact_id, organization_id) references public.contacts(id, organization_id)
);

create table public.meetings (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  organization_id uuid not null references public.organizations(id),
  opportunity_id uuid,
  owner_id uuid not null references public.staff_members(id),
  booked_at timestamptz not null,
  scheduled_at timestamptz,
  format text,
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled', 'no-show')),
  notes text,
  next_steps text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, organization_id),
  foreign key (opportunity_id, organization_id) references public.opportunities(id, organization_id)
);

create table public.meeting_contacts (
  meeting_id uuid not null,
  contact_id uuid not null,
  organization_id uuid not null,
  primary key (meeting_id, contact_id),
  foreign key (meeting_id, organization_id) references public.meetings(id, organization_id),
  foreign key (contact_id, organization_id) references public.contacts(id, organization_id)
);

create table public.sales_activities (
  id uuid primary key default gen_random_uuid(),
  legacy_reference text unique,
  organization_id uuid not null references public.organizations(id),
  owner_id uuid not null references public.staff_members(id),
  opportunity_id uuid,
  meeting_id uuid,
  kind text not null check (kind in ('outreach', 'interaction', 'meeting', 'note')),
  channel text,
  occurred_at timestamptz not null,
  summary text,
  response_received boolean,
  next_action text,
  due_at timestamptz,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (opportunity_id, organization_id) references public.opportunities(id, organization_id),
  foreign key (meeting_id, organization_id) references public.meetings(id, organization_id),
  check (kind <> 'meeting' or meeting_id is not null)
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inquiry_number text not null check (length(btrim(inquiry_number)) > 0 and inquiry_number = btrim(inquiry_number)),
  inquiry_date date,
  advisor_id uuid references public.staff_members(id),
  advisor_name text,
  proposal_status text not null default 'New Inquiry' check (length(btrim(proposal_status)) > 0),
  booking_date date,
  gtse_invoice_number text,
  execution_date date,
  organization_id uuid references public.organizations(id),
  contact_id uuid,
  opportunity_id uuid unique,
  event_id uuid references public.events(id),
  reservations_owner_id uuid references public.staff_members(id),
  -- Snapshots preserve the original inquiry even if directory details change.
  agency_name text,
  agency_country text,
  agency_city text,
  agent_name text,
  agent_email text,
  business_type text,
  fit_or_group text,
  service_description text,
  service_type_or_name text,
  city_of_event text,
  quantity integer check (quantity >= 0),
  quantity_unit text,
  supplier_id uuid references public.organizations(id),
  supplier_name text,
  event_name text,
  destination text,
  traveler_category text,
  last_updated_date date,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (contact_id, organization_id) references public.contacts(id, organization_id),
  foreign key (opportunity_id, organization_id) references public.opportunities(id, organization_id),
  check (contact_id is null or organization_id is not null),
  check (opportunity_id is null or organization_id is not null)
);
create unique index inquiries_unique_number on public.inquiries (lower(inquiry_number));
comment on column public.inquiries.inquiry_number is 'Unique inquiry reference, stored as text to preserve formatting and leading zeros.';
comment on column public.inquiries.fit_or_group is 'Supplied classification; never inferred from quantity or account focus.';

-- Deliberately separate from the general inquiry record. No calculation rules,
-- generated financial columns, or automatic totals are introduced.
create table public.inquiry_financials (
  inquiry_id uuid primary key references public.inquiries(id),
  supplier_cost_to_gtse text,
  total_cost_to_client text,
  utilidad text,
  gtse_net_percentage text,
  currency text,
  legacy_client_price_cents bigint,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.inquiry_financials is 'Client-supplied amounts and percentages, preserved verbatim, including formats and fees. No financial formulas.';

create table public.supplier_costs (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.inquiries(id),
  supplier_id uuid references public.organizations(id),
  description text,
  amount_supplied text,
  currency text,
  legacy_amount_cents bigint,
  source_row_id uuid references crm_private.source_rows(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index relationship lookups used by event details, ownership and activity logs.
create index organizations_sales_owner_idx on public.organizations (assigned_sales_owner_id);
create index organizations_source_idx on public.organizations (source_row_id);
create index organization_roles_role_idx on public.organization_roles (directory_role, organization_id);
create index contacts_source_idx on public.contacts (source_row_id);
create index contacts_organization_idx on public.contacts (organization_id);
create index events_source_idx on public.events (source_row_id);
create index events_starts_on_idx on public.events (starts_on);
create index opportunities_organization_idx on public.opportunities (organization_id);
create index opportunities_contact_idx on public.opportunities (contact_id, organization_id);
create index opportunities_owner_idx on public.opportunities (sales_owner_id);
create index opportunities_event_idx on public.opportunities (event_id);
create index opportunities_source_idx on public.opportunities (source_row_id);
create index meetings_organization_idx on public.meetings (organization_id);
create index meetings_opportunity_idx on public.meetings (opportunity_id, organization_id);
create index meetings_owner_booked_idx on public.meetings (owner_id, booked_at);
create index meeting_contacts_contact_idx on public.meeting_contacts (contact_id, organization_id);
create index sales_activities_owner_date_idx on public.sales_activities (owner_id, occurred_at, organization_id);
create index sales_activities_organization_idx on public.sales_activities (organization_id);
create index sales_activities_opportunity_idx on public.sales_activities (opportunity_id, organization_id);
create index sales_activities_meeting_idx on public.sales_activities (meeting_id, organization_id);
create index sales_activities_source_idx on public.sales_activities (source_row_id);
create index inquiries_event_idx on public.inquiries (event_id);
create index inquiries_organization_idx on public.inquiries (organization_id);
create index inquiries_contact_idx on public.inquiries (contact_id, organization_id);
create index inquiries_owner_idx on public.inquiries (reservations_owner_id);
create index inquiries_advisor_idx on public.inquiries (advisor_id);
create index inquiries_supplier_idx on public.inquiries (supplier_id);
create index inquiries_source_idx on public.inquiries (source_row_id);
create index inquiries_execution_idx on public.inquiries (execution_date);
create index supplier_costs_inquiry_idx on public.supplier_costs (inquiry_id);
create index supplier_costs_supplier_idx on public.supplier_costs (supplier_id);
create index supplier_costs_source_idx on public.supplier_costs (source_row_id);

do $$
declare name text;
begin
  foreach name in array array['staff_members', 'organizations', 'contacts', 'events', 'opportunities', 'meetings', 'sales_activities', 'inquiries', 'inquiry_financials', 'supplier_costs'] loop
    execute format('create trigger touch_updated_at before update on public.%I for each row execute function crm_private.touch_updated_at()', name);
  end loop;
  foreach name in array array['staff_members', 'organizations', 'organization_roles', 'contacts', 'events', 'opportunities', 'meetings', 'meeting_contacts', 'sales_activities', 'inquiries', 'inquiry_financials', 'supplier_costs'] loop
    execute format('alter table public.%I enable row level security', name);
    execute format('revoke all on public.%I from public, anon, authenticated', name);
    execute format('grant all on public.%I to service_role', name);
  end loop;
end;
$$;
alter table crm_private.source_rows enable row level security;
revoke all on crm_private.source_rows from public, anon, authenticated;
grant usage on schema crm_private to service_role;
grant all on crm_private.source_rows to service_role;
revoke all on function crm_private.touch_updated_at() from public, anon, authenticated;

-- Spreadsheet-compatible read models. Invoker permissions/RLS apply, and the
-- financial log is not granted to browser roles. App role policies come later.
create view public.sales_client_list with (security_invoker = true) as
select
  o.company as "COMPANY", c.first_name as "FIRST NAME", c.last_name as "LAST NAME",
  c.job_title as "JOB TITLE", c.email_address as "EMAIL ADDRESS", c.whatsapp as "WHATSAPP",
  coalesce(c.state_city, o.state_city) as "STATE / CITY", coalesce(c.country, o.country) as "COUNTRY",
  c.language as "ENG / SPA", coalesce(c.sales_notes, o.sales_notes) as "SALES NOTES",
  o.company_description as "Description of the Company (AI)"
from public.organizations o left join public.contacts c on c.organization_id = o.id
where exists (select 1 from public.organization_roles r where r.organization_id = o.id and r.directory_role = 'client');

create view public.supplier_partner_details with (security_invoker = true) as
select
  o.company as "COMPANY", c.first_name as "FIRST NAME", c.last_name as "LAST NAME",
  c.job_title as "JOB TITLE", c.email_address as "EMAIL ADDRESS", c.whatsapp as "WHATSAPP",
  coalesce(c.state_city, o.state_city) as "STATE / CITY", coalesce(c.country, o.country) as "COUNTRY",
  c.language as "ENG / SPA", coalesce(c.sales_notes, o.sales_notes) as "SALES NOTES",
  o.company_description as "Description of the Company (AI)"
from public.organizations o left join public.contacts c on c.organization_id = o.id
where exists (select 1 from public.organization_roles r where r.organization_id = o.id and r.directory_role in ('supplier', 'partner'));

create view public.reservations_log with (security_invoker = true) as
select
  i.inquiry_number as "Inquiry #",
  i.inquiry_date as "DATE OF INQUIRY - Month/ Day / Year",
  i.advisor_name as "ADVISOR", i.proposal_status as "Proposal Status",
  i.booking_date as "DATE OF BOOKING - Month/ Day / Year",
  i.gtse_invoice_number as "GTSE Invoice Number",
  i.execution_date as "Execution Date for Event or Travel - Month/ Day / Year",
  i.agency_name as "Agency Name", i.agency_country as "Agency Country", i.agency_city as "Agency City",
  i.agent_name as "Agent Name", i.agent_email as "Agent Email",
  i.business_type as "Type of Business", i.fit_or_group as "FIT OR GROUP",
  i.service_description as "Service Description", i.service_type_or_name as "Type of service or name",
  i.city_of_event as "CITY OF EVENT", i.quantity as "# OF TICKETS OR PASSENGERS",
  i.supplier_name as "Supplier Name",
  f.supplier_cost_to_gtse as "Supplier Cost to GTSE (Including any credit card fees etc.)",
  f.total_cost_to_client as "Total Cost to Client", f.utilidad as "UTILIDAD",
  f.gtse_net_percentage as "GTSE NET % of price over margin"
from public.inquiries i left join public.inquiry_financials f on f.inquiry_id = i.id;

revoke all on public.sales_client_list, public.supplier_partner_details, public.reservations_log from public, anon, authenticated;
grant select on public.sales_client_list, public.supplier_partner_details, public.reservations_log to service_role;

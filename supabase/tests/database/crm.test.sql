begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

-- These are the client's spreadsheet columns, including their order.
select is((select array_agg(column_name::text order by ordinal_position)
  from information_schema.columns where table_schema = 'public' and table_name = 'sales_client_list'), array[
  'COMPANY', 'FIRST NAME', 'LAST NAME', 'JOB TITLE', 'EMAIL ADDRESS',
  'WHATSAPP', 'STATE / CITY', 'COUNTRY', 'ENG / SPA', 'SALES NOTES',
  'Description of the Company (AI)'
], 'All 11 sales directory columns are preserved');
select is((select array_agg(column_name::text order by ordinal_position)
  from information_schema.columns where table_schema = 'public' and table_name = 'supplier_partner_details'), array[
  'COMPANY', 'FIRST NAME', 'LAST NAME', 'JOB TITLE', 'EMAIL ADDRESS',
  'WHATSAPP', 'STATE / CITY', 'COUNTRY', 'ENG / SPA', 'SALES NOTES',
  'Description of the Company (AI)'
], 'All 11 supplier/partner columns are preserved');
select is((select array_agg(column_name::text order by ordinal_position)
  from information_schema.columns where table_schema = 'public' and table_name = 'reservations_log'), array[
  'Inquiry #', 'DATE OF INQUIRY - Month/ Day / Year', 'ADVISOR',
  'Proposal Status', 'DATE OF BOOKING - Month/ Day / Year', 'GTSE Invoice Number',
  'Execution Date for Event or Travel - Month/ Day / Year', 'Agency Name',
  'Agency Country', 'Agency City', 'Agent Name', 'Agent Email', 'Type of Business',
  'FIT OR GROUP', 'Service Description', 'Type of service or name', 'CITY OF EVENT',
  '# OF TICKETS OR PASSENGERS', 'Supplier Name',
  'Supplier Cost to GTSE (Including any credit card fees etc.)',
  'Total Cost to Client', 'UTILIDAD', 'GTSE NET % of price over margin'
], 'All 23 reservations columns are preserved');

select is((select count(*) from sales_client_list), 5::bigint, 'Five fictional clients loaded');
select is((select count(*) from supplier_partner_details), 3::bigint, 'Three fictional suppliers loaded');
select is((select count(*) from reservations_log), 4::bigint, 'One row per fictional inquiry');
select is((select count(*) from events), 5::bigint, 'All event categories loaded');
select is((select count(*) from crm_private.source_rows), 29::bigint, 'Every original fixture row archived');
select is((select count(*) from supplier_costs), 7::bigint, 'Separate original supplier cost lines preserved');
select is((select count(*) from inquiries i join events e on e.id = i.event_id), 4::bigint, 'All inquiries retain their event links');
select is((select count(*) from inquiries where traveler_category is not null or fit_or_group is not null), 0::bigint, 'Unknown classifications are not invented');
select ok(not exists (
  select from inquiries i join crm_private.source_rows s on s.id = i.source_row_id
  where s.original_values->>'id' <> i.inquiry_number
    or s.original_values->>'event' <> i.event_name
    or (s.original_values->>'travelers')::integer <> i.quantity
), 'Inquiry references, event snapshots and quantities match archived originals');
select ok(not exists (
  select from inquiries i join inquiry_financials f on f.inquiry_id = i.id
  join crm_private.source_rows s on s.id = i.source_row_id
  where (s.original_values->>'revenueCents')::bigint <> f.legacy_client_price_cents
), 'Original client prices retained without recalculation');

select throws_ok($$insert into inquiries (inquiry_number) values ('gt-1001')$$,
  '23505', null, 'Duplicate inquiry numbers rejected regardless of case');
select throws_ok($$insert into inquiries (inquiry_number) values ('  GT-1001  ')$$,
  '23514', null, 'Whitespace cannot disguise duplicate inquiry numbers');
select throws_ok($$insert into inquiries (inquiry_number) values (' ')$$,
  '23514', null, 'Blank inquiry numbers rejected');
select lives_ok($$insert into inquiries (inquiry_number) values ('0001'), ('001')$$,
  'Leading zeros are preserved in distinct text references');
select throws_ok($$insert into inquiries (inquiry_number, event_id)
  values ('TEST-NO-EVENT', '00000000-0000-0000-0000-000000000000')$$,
  '23503', null, 'Inquiries cannot point to nonexistent events');
select throws_ok($$delete from events where legacy_reference = 'event-miami-race'$$,
  '23503', null, 'Deleting an event cannot silently remove linked inquiries');
select throws_ok($$insert into inquiries (inquiry_number, organization_id, contact_id)
  select 'TEST-WRONG-CONTACT', o.id, c.id from organizations o cross join contacts c
  where o.legacy_reference = 'org-1' and c.organization_id <> o.id limit 1$$,
  '23503', null, 'Contacts must belong to the inquiry organization');
select throws_ok($$insert into inquiries (inquiry_number, organization_id, opportunity_id)
  select 'TEST-DUPLICATE-HANDOFF', organization_id, opportunity_id from inquiries
  where inquiry_number = 'GT-1001'$$,
  '23505', null, 'An opportunity cannot create duplicate reservation handoffs');
select throws_ok($$update events set ends_on = starts_on - 1 where starts_on is not null$$,
  '23514', null, 'Event date ranges remain valid');

-- Directory edits must not rewrite the historical inquiry snapshots.
update organizations set company = 'Renamed agency' where legacy_reference = 'org-1';
select is((select agency_name from inquiries where inquiry_number = 'GT-1001'),
  'Atlas Travel Collective', 'Agency snapshot survives directory renaming');

-- Financial entries are supplied text; no pricing or margin formula is assumed.
update inquiry_financials set supplier_cost_to_gtse = 'EUR 1.234,56 incl fees',
  total_cost_to_client = '$9,999.00', utilidad = 'Client supplied: 125', gtse_net_percentage = '12,5%'
where inquiry_id = (select id from inquiries where inquiry_number = 'GT-1001');
update inquiries set quantity = 99 where inquiry_number = 'GT-1001';
select results_eq($$select supplier_cost_to_gtse, total_cost_to_client, utilidad, gtse_net_percentage
  from inquiry_financials where inquiry_id = (select id from inquiries where inquiry_number = 'GT-1001')$$,
  $$values ('EUR 1.234,56 incl fees'::text, '$9,999.00'::text, 'Client supplied: 125'::text, '12,5%'::text)$$,
  'Amounts and percentages stay verbatim when an inquiry changes');
select ok((select supplier_cost_to_gtse is null and utilidad is null and gtse_net_percentage is null
  from inquiry_financials where inquiry_id = (select id from inquiries where inquiry_number = 'GT-1004')),
  'Missing financial figures stay empty');

-- Permissions deliberately deny app users until the authentication milestone.
select ok(c.relrowsecurity, c.relname || ' has row-level security')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' order by c.relname;
select ok(not has_table_privilege(r.role_name, c.oid, 'SELECT,INSERT,UPDATE,DELETE'),
  r.role_name || ' cannot access ' || c.relname)
from pg_class c join pg_namespace n on n.oid = c.relnamespace
cross join (values ('anon'), ('authenticated')) r(role_name)
where n.nspname = 'public' and c.relkind in ('r', 'v') order by c.relname, r.role_name;
select ok(not has_schema_privilege('authenticated', 'crm_private', 'USAGE')
  and not has_schema_privilege('anon', 'crm_private', 'USAGE'), 'Raw source rows are outside browser access');
select is((select count(*) from pg_policies where schemaname in ('public', 'crm_private')),
  0::bigint, 'No permissive policies precede authenticated role design');
select ok(c.reloptions @> array['security_invoker=true'], c.relname || ' respects invoker permissions')
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'v' order by c.relname;

-- Even an accidental SELECT grant must not bypass the default-deny RLS policy.
grant select on inquiry_financials to authenticated;
select lives_ok($$do $check$
declare visible bigint;
begin
  set local role authenticated;
  select count(*) into visible from public.inquiry_financials;
  reset role;
  if visible <> 0 then raise exception 'Financial records leaked'; end if;
end;
$check$;$$, 'Authenticated identity cannot read finances without an access policy');

select * from finish();
rollback;

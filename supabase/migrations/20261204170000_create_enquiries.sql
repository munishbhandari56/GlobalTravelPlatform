create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  idempotency_key uuid not null unique,
  created_at timestamptz not null default now(),
  contact_name text not null check (char_length(contact_name) between 1 and 120),
  contact_email text not null check (char_length(contact_email) between 3 and 254),
  contact_phone text check (contact_phone is null or char_length(contact_phone) <= 32),
  requested_destination text not null check (char_length(requested_destination) between 1 and 160),
  travel_date date,
  traveller_count text not null check (char_length(traveller_count) between 1 and 30),
  start_location text check (start_location is null or char_length(start_location) <= 120),
  trip_days smallint not null check (trip_days between 1 and 60),
  traveller_type text not null check (char_length(traveller_type) between 1 and 30),
  interests text not null check (char_length(interests) between 1 and 120),
  travel_pace text not null check (char_length(travel_pace) between 1 and 30),
  budget_preference text check (budget_preference is null or char_length(budget_preference) <= 200),
  itinerary_draft text not null check (char_length(itinerary_draft) between 1 and 12000),
  contact_consent boolean not null default false,
  consented_at timestamptz,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  email_status text not null default 'pending' check (email_status in ('pending', 'not_configured', 'sent', 'partial', 'failed')),
  customer_email_sent_at timestamptz,
  team_email_sent_at timestamptz,
  constraint enquiry_consent_timestamp check (not contact_consent or consented_at is not null)
);

create index enquiries_created_at_idx on public.enquiries(created_at desc);
create index enquiries_status_created_at_idx on public.enquiries(status, created_at desc);

alter table public.enquiries enable row level security;

revoke all privileges on table public.enquiries from anon, authenticated;
grant all privileges on table public.enquiries to service_role;

-- Enquiries contain contact and trip details. No client-facing policies are added.

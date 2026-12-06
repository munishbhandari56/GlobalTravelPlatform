alter table public.enquiries
  drop constraint if exists enquiries_trip_days_check;

alter table public.enquiries
  add constraint enquiries_trip_days_check check (trip_days between 1 and 365);

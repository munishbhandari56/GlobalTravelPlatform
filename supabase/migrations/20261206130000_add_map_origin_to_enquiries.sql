alter table public.enquiries
  add column if not exists start_location_address text,
  add column if not exists start_location_latitude double precision,
  add column if not exists start_location_longitude double precision,
  add column if not exists start_location_source text;

alter table public.enquiries
  add constraint enquiries_start_location_address_length
    check (start_location_address is null or char_length(start_location_address) <= 500),
  add constraint enquiries_start_location_latitude_range
    check (start_location_latitude is null or start_location_latitude between -90 and 90),
  add constraint enquiries_start_location_longitude_range
    check (start_location_longitude is null or start_location_longitude between -180 and 180),
  add constraint enquiries_start_location_coordinates_pair
    check ((start_location_latitude is null) = (start_location_longitude is null)),
  add constraint enquiries_start_location_source_valid
    check (start_location_source is null or start_location_source in ('dropdown', 'map')),
  add constraint enquiries_start_location_map_requires_coordinates
    check (start_location_source is distinct from 'map' or start_location_latitude is not null);

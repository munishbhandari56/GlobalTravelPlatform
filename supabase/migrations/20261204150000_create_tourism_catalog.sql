create table public.destination_groups (
  slug text primary key,
  title text not null,
  display_order smallint not null unique check (display_order > 0),
  created_at timestamptz not null default now()
);

create table public.destination_photos (
  photo_key text primary key,
  destination_name text not null,
  image_url text,
  missing_reason text,
  constraint destination_photos_image_or_fallback check (
    image_url is not null or missing_reason is not null
  )
);

-- Detailed provenance is retained for maintainers, not exposed to public API roles.
create table public.photo_rights (
  photo_key text primary key references public.destination_photos(photo_key) on delete cascade,
  commons_title text,
  source_page text,
  photographer text,
  license text,
  credit_html text,
  file_url text
);

create table public.destinations (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  group_slug text not null references public.destination_groups(slug) on update cascade,
  name text not null,
  description text not null,
  experience text not null,
  exploration_time text not null,
  activities text[] not null default '{}',
  photo_key text references public.destination_photos(photo_key) on update cascade,
  display_order smallint not null check (display_order > 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, group_slug),
  unique (group_slug, display_order)
);

create table public.destination_pages (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  group_slug text not null references public.destination_groups(slug) on update cascade,
  destination_slug text,
  name text not null,
  introduction text not null,
  best_time text not null,
  hero_photo_key text references public.destination_photos(photo_key) on update cascade,
  multi_day_note text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint destination_pages_destination_group_fk
    foreign key (destination_slug, group_slug)
    references public.destinations(slug, group_slug) on update cascade,
  constraint destination_pages_unique_group_landing unique (group_slug, destination_slug)
);

create unique index destination_pages_one_group_landing
  on public.destination_pages(group_slug)
  where destination_slug is null;

create table public.attractions (
  page_slug text not null references public.destination_pages(slug) on delete cascade,
  name text not null,
  description text not null,
  photo_key text references public.destination_photos(photo_key) on update cascade,
  distance_from_base text not null,
  exploration_time text,
  note text,
  display_order smallint not null check (display_order > 0),
  primary key (page_slug, name),
  unique (page_slug, display_order)
);

create table public.day_routes (
  page_slug text not null references public.destination_pages(slug) on delete cascade,
  route_key text not null,
  title text not null,
  base text not null,
  start_point text not null,
  distance_estimate text not null,
  travel_time_estimate text not null,
  total_duration text not null,
  note text not null,
  display_order smallint not null check (display_order > 0),
  primary key (page_slug, route_key),
  unique (page_slug, display_order)
);

create table public.day_route_stops (
  page_slug text not null,
  route_key text not null,
  stop_order smallint not null check (stop_order > 0),
  name text not null,
  transfer text not null,
  time_on_site text not null,
  description text,
  primary key (page_slug, route_key, stop_order),
  foreign key (page_slug, route_key)
    references public.day_routes(page_slug, route_key) on delete cascade
);

create table public.destination_sources (
  page_slug text not null references public.destination_pages(slug) on delete cascade,
  label text not null,
  url text not null check (url ~ '^https?://'),
  primary key (page_slug, url)
);

create table public.region_guides (
  group_slug text primary key references public.destination_groups(slug) on delete cascade,
  recommended_duration text not null,
  route_note text not null,
  stay_guidance text not null,
  experiences text[] not null default '{}',
  safety_guidance text[] not null default '{}',
  source_label text not null,
  source_url text not null check (source_url ~ '^https?://')
);

create table public.region_routes (
  group_slug text not null references public.region_guides(group_slug) on delete cascade,
  display_order smallint not null check (display_order > 0),
  from_name text not null,
  to_name text not null,
  distance_estimate text not null,
  travel_time_estimate text not null,
  primary key (group_slug, display_order)
);

create table public.region_day_plans (
  group_slug text not null references public.region_guides(group_slug) on delete cascade,
  plan_order smallint not null check (plan_order > 0),
  base text not null,
  route text[] not null default '{}',
  travel_guidance text not null,
  exploration_guidance text not null,
  total_duration text not null,
  overnight_location text not null,
  note text not null,
  primary key (group_slug, plan_order)
);

create index destinations_group_order_idx on public.destinations(group_slug, display_order);
create index attractions_page_order_idx on public.attractions(page_slug, display_order);
create index day_routes_page_order_idx on public.day_routes(page_slug, display_order);

alter table public.destination_groups enable row level security;
alter table public.destination_photos enable row level security;
alter table public.photo_rights enable row level security;
alter table public.destinations enable row level security;
alter table public.destination_pages enable row level security;
alter table public.attractions enable row level security;
alter table public.day_routes enable row level security;
alter table public.day_route_stops enable row level security;
alter table public.destination_sources enable row level security;
alter table public.region_guides enable row level security;
alter table public.region_routes enable row level security;
alter table public.region_day_plans enable row level security;

revoke all privileges on table
  public.destination_groups,
  public.destination_photos,
  public.photo_rights,
  public.destinations,
  public.destination_pages,
  public.attractions,
  public.day_routes,
  public.day_route_stops,
  public.destination_sources,
  public.region_guides,
  public.region_routes,
  public.region_day_plans
from anon, authenticated;

grant select on table
  public.destination_groups,
  public.destination_photos,
  public.destinations,
  public.destination_pages,
  public.attractions,
  public.day_routes,
  public.day_route_stops,
  public.destination_sources,
  public.region_guides,
  public.region_routes,
  public.region_day_plans
to anon, authenticated;

create policy "Public can read destination groups"
  on public.destination_groups for select to anon, authenticated using (true);

create policy "Public can read published destination photos"
  on public.destination_photos for select to anon, authenticated using (true);

create policy "Public can read published destinations"
  on public.destinations for select to anon, authenticated using (is_published);

create policy "Public can read published destination pages"
  on public.destination_pages for select to anon, authenticated
  using (
    is_published and (
      destination_slug is null or exists (
        select 1 from public.destinations d
        where d.slug = destination_slug and d.is_published
      )
    )
  );

create policy "Public can read attractions for published pages"
  on public.attractions for select to anon, authenticated
  using (exists (
    select 1 from public.destination_pages p
    where p.slug = page_slug and p.is_published
  ));

create policy "Public can read routes for published pages"
  on public.day_routes for select to anon, authenticated
  using (exists (
    select 1 from public.destination_pages p
    where p.slug = page_slug and p.is_published
  ));

create policy "Public can read stops for published pages"
  on public.day_route_stops for select to anon, authenticated
  using (exists (
    select 1 from public.destination_pages p
    where p.slug = page_slug and p.is_published
  ));

create policy "Public can read sources for published pages"
  on public.destination_sources for select to anon, authenticated
  using (exists (
    select 1 from public.destination_pages p
    where p.slug = page_slug and p.is_published
  ));

create policy "Public can read region guides"
  on public.region_guides for select to anon, authenticated using (true);

create policy "Public can read region routes"
  on public.region_routes for select to anon, authenticated using (true);

create policy "Public can read region day plans"
  on public.region_day_plans for select to anon, authenticated using (true);

-- No grants or policies are created for photo_rights. Photo attribution and source
-- metadata stays available to privileged maintainers but is not exposed by the Data API.

type Table<Row extends Record<string, unknown>> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
};

type DestinationGroupRow = { slug: string; title: string; display_order: number };
type DestinationRow = {
  slug: string;
  group_slug: string;
  name: string;
  description: string;
  experience: string;
  exploration_time: string;
  activities: string[];
  photo_key: string | null;
  display_order: number;
  is_published: boolean;
};
type DestinationPhotoRow = { photo_key: string; destination_name: string; image_url: string | null; missing_reason: string | null };
type DestinationPageRow = {
  slug: string;
  group_slug: string;
  destination_slug: string | null;
  name: string;
  introduction: string;
  best_time: string;
  hero_photo_key: string | null;
  multi_day_note: string;
  is_published: boolean;
};
type AttractionRow = {
  page_slug: string;
  name: string;
  description: string;
  photo_key: string | null;
  distance_from_base: string;
  exploration_time: string | null;
  note: string | null;
  display_order: number;
};
type DayRouteRow = {
  page_slug: string;
  route_key: string;
  title: string;
  base: string;
  start_point: string;
  distance_estimate: string;
  travel_time_estimate: string;
  total_duration: string;
  note: string;
  display_order: number;
};
type DayRouteStopRow = {
  page_slug: string;
  route_key: string;
  stop_order: number;
  name: string;
  transfer: string;
  time_on_site: string;
  description: string | null;
};
type DestinationSourceRow = { page_slug: string; label: string; url: string };
type RegionGuideRow = {
  group_slug: string;
  recommended_duration: string;
  route_note: string;
  stay_guidance: string;
  experiences: string[];
  safety_guidance: string[];
  source_label: string;
  source_url: string;
};
type RegionRouteRow = {
  group_slug: string;
  display_order: number;
  from_name: string;
  to_name: string;
  distance_estimate: string;
  travel_time_estimate: string;
};
type RegionDayPlanRow = {
  group_slug: string;
  plan_order: number;
  base: string;
  route: string[];
  travel_guidance: string;
  exploration_guidance: string;
  total_duration: string;
  overnight_location: string;
  note: string;
};
type EnquiryRow = {
  id: string;
  idempotency_key: string;
  created_at: string;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  requested_destination: string;
  travel_date: string | null;
  traveller_count: string;
  start_location: string | null;
  start_location_address: string | null;
  start_location_latitude: number | null;
  start_location_longitude: number | null;
  start_location_source: "dropdown" | "map" | null;
  trip_days: number;
  traveller_type: string;
  interests: string;
  travel_pace: string;
  budget_preference: string | null;
  itinerary_draft: string;
  contact_consent: boolean;
  consented_at: string | null;
  status: "new" | "contacted" | "closed";
  email_status: "pending" | "not_configured" | "sent" | "partial" | "failed";
  customer_email_sent_at: string | null;
  team_email_sent_at: string | null;
};

export type Database = {
  public: {
    Tables: {
      destination_groups: Table<DestinationGroupRow>;
      destinations: Table<DestinationRow>;
      destination_photos: Table<DestinationPhotoRow>;
      destination_pages: Table<DestinationPageRow>;
      attractions: Table<AttractionRow>;
      day_routes: Table<DayRouteRow>;
      day_route_stops: Table<DayRouteStopRow>;
      destination_sources: Table<DestinationSourceRow>;
      region_guides: Table<RegionGuideRow>;
      region_routes: Table<RegionRouteRow>;
      region_day_plans: Table<RegionDayPlanRow>;
      enquiries: Table<EnquiryRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<Name extends keyof Database["public"]["Tables"]> = Database["public"]["Tables"][Name]["Row"];

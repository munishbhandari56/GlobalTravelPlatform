import "server-only";
import { destinationGroups, type DestinationGroup } from "@/data/destination-groups";
import { getDestinationBySlug, photoCredits, type Destination, type DestinationPhoto } from "@/data/destinations";
import type { RegionGuide } from "@/data/region-guides";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type PublishedDestinationCard = {
  slug: string;
  name: string;
  description: string;
  experience: string;
  photoKey: string | null;
  imageUrl: string | null;
  missingReason: string | null;
};

export type SupabaseDestinationContent = {
  destination: Destination;
  regionGroup: DestinationGroup;
  regionGuide: RegionGuide | undefined;
  photoOverrides: Record<string, DestinationPhoto>;
};

function logSupabaseReadError(context: string, message: string) {
  console.error(`[destination-data] Supabase ${context} query failed: ${message}`);
}

function slugifyDestinationName(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getBundledDestinationCards(): PublishedDestinationCard[] {
  return destinationGroups.flatMap((group) => group.locations.map((location) => {
    const photo = location.photoKey ? photoCredits[location.photoKey] : undefined;
    return {
      slug: slugifyDestinationName(location.name),
      name: location.name,
      description: location.description,
      experience: location.experience,
      photoKey: location.photoKey ?? null,
      imageUrl: photo?.imageUrl ?? null,
      missingReason: photo?.missingReason ?? null,
    };
  }));
}

export async function getPublishedDestinationCards(): Promise<PublishedDestinationCard[] | null> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return getBundledDestinationCards();

  const { data: rows, error } = await supabase
    .from("destinations")
    .select("slug,name,description,experience,photo_key")
    .eq("is_published", true)
    .order("group_slug", { ascending: true })
    .order("display_order", { ascending: true });

  if (error) {
    logSupabaseReadError("homepage destinations", error.message);
    return null;
  }

  const photoKeys = [...new Set(rows.map((row) => row.photo_key).filter((key): key is string => Boolean(key)))];
  const photoRows = photoKeys.length
    ? await supabase.from("destination_photos").select("photo_key,image_url,missing_reason,destination_name").in("photo_key", photoKeys)
    : { data: [], error: null };

  if (photoRows.error) {
    logSupabaseReadError("homepage destination photos", photoRows.error.message);
    return null;
  }

  const photosByKey = new Map((photoRows.data ?? []).map((photo) => [photo.photo_key, photo]));
  return rows.map((row) => {
    const photo = row.photo_key ? photosByKey.get(row.photo_key) : undefined;
    return {
      slug: row.slug,
      name: row.name,
      description: row.description,
      experience: row.experience,
      photoKey: row.photo_key,
      imageUrl: photo?.image_url ?? (row.photo_key ? photoCredits[row.photo_key]?.imageUrl ?? null : null),
      missingReason: photo?.missing_reason ?? (row.photo_key ? photoCredits[row.photo_key]?.missingReason ?? null : null),
    };
  });
}

export async function getDestinationContentFromSupabase(slug: string): Promise<SupabaseDestinationContent | null> {
  const supabase = createSupabaseServerClient();
  if (!supabase) return null;

  const { data: page, error: pageError } = await supabase
    .from("destination_pages")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (pageError) {
    logSupabaseReadError(`destination page ${slug}`, pageError.message);
    return null;
  }
  if (!page) return null;

  const [groupResult, locationsResult, attractionsResult, routesResult, stopsResult, sourcesResult, guideResult, regionRoutesResult, regionPlansResult] = await Promise.all([
    supabase.from("destination_groups").select("*").eq("slug", page.group_slug).maybeSingle(),
    supabase.from("destinations").select("*").eq("group_slug", page.group_slug).eq("is_published", true).order("display_order"),
    supabase.from("attractions").select("*").eq("page_slug", slug).order("display_order"),
    supabase.from("day_routes").select("*").eq("page_slug", slug).order("display_order"),
    supabase.from("day_route_stops").select("*").eq("page_slug", slug).order("stop_order"),
    supabase.from("destination_sources").select("*").eq("page_slug", slug),
    supabase.from("region_guides").select("*").eq("group_slug", page.group_slug).maybeSingle(),
    supabase.from("region_routes").select("*").eq("group_slug", page.group_slug).order("display_order"),
    supabase.from("region_day_plans").select("*").eq("group_slug", page.group_slug).order("plan_order"),
  ]);

  const results = [groupResult, locationsResult, attractionsResult, routesResult, stopsResult, sourcesResult, guideResult, regionRoutesResult, regionPlansResult];
  const queryError = results.find((result) => result.error)?.error;
  if (queryError) {
    logSupabaseReadError(`detail content ${slug}`, queryError.message);
    return null;
  }

  const group = groupResult.data;
  const staticGroup = destinationGroups.find((item) => item.id === page.group_slug);
  if (!group || !staticGroup) return null;

  const photoKeys = [...new Set([
    page.hero_photo_key,
    ...(attractionsResult.data ?? []).map((attraction) => attraction.photo_key),
    ...(locationsResult.data ?? []).map((location) => location.photo_key),
  ].filter((key): key is string => Boolean(key)))];
  const photoResult = photoKeys.length
    ? await supabase.from("destination_photos").select("photo_key,destination_name,image_url,missing_reason").in("photo_key", photoKeys)
    : { data: [], error: null };

  if (photoResult.error) {
    logSupabaseReadError(`detail photos ${slug}`, photoResult.error.message);
    return null;
  }

  const staticDestination = getDestinationBySlug(slug);
  if (!staticDestination) return null;

  const stopsByRoute = new Map<string, typeof stopsResult.data>();
  for (const stop of stopsResult.data ?? []) {
    const routeStops = stopsByRoute.get(stop.route_key) ?? [];
    routeStops.push(stop);
    stopsByRoute.set(stop.route_key, routeStops);
  }

  const destination: Destination = {
    ...staticDestination,
    name: page.name,
    intro: page.introduction,
    bestTime: page.best_time,
    heroPhotoKey: page.hero_photo_key ?? staticDestination.heroPhotoKey,
    multiDayNote: page.multi_day_note,
    attractions: (attractionsResult.data ?? []).map((attraction) => ({
      name: attraction.name,
      description: attraction.description,
      photoKey: attraction.photo_key ?? "",
      distance: attraction.distance_from_base,
      explorationTime: attraction.exploration_time ?? undefined,
      note: attraction.note ?? undefined,
    })),
    dayRoutes: (routesResult.data ?? []).map((route) => ({
      title: route.title,
      base: route.base,
      start: route.start_point,
      distance: route.distance_estimate,
      travelTime: route.travel_time_estimate,
      duration: route.total_duration,
      note: route.note,
      stops: (stopsByRoute.get(route.route_key) ?? []).map((stop) => ({
        name: stop.name,
        transfer: stop.transfer,
        timeOnSite: stop.time_on_site,
        description: stop.description ?? undefined,
      })),
    })),
    sources: (sourcesResult.data ?? []).map(({ label, url }) => ({ label, url })),
  };

  const regionGroup: DestinationGroup = {
    id: group.slug,
    title: group.title,
    locations: (locationsResult.data ?? []).map((location) => ({
      name: location.name,
      description: location.description,
      experience: location.experience,
      explorationTime: location.exploration_time,
      activities: location.activities,
      photoKey: location.photo_key ?? undefined,
    })),
  };

  const guide = guideResult.data;
  const regionGuide: RegionGuide | undefined = guide ? {
    duration: guide.recommended_duration,
    routeNote: guide.route_note,
    routes: (regionRoutesResult.data ?? []).map((route) => ({
      from: route.from_name,
      to: route.to_name,
      distance: route.distance_estimate,
      time: route.travel_time_estimate,
    })),
    dayPlans: (regionPlansResult.data ?? []).map((plan) => ({
      base: plan.base,
      route: plan.route,
      travel: plan.travel_guidance,
      explore: plan.exploration_guidance,
      total: plan.total_duration,
      overnight: plan.overnight_location,
      note: plan.note,
    })),
    stay: guide.stay_guidance,
    experiences: guide.experiences,
    safety: guide.safety_guidance,
    source: { label: guide.source_label, url: guide.source_url },
  } : undefined;

  const photoOverrides: Record<string, DestinationPhoto> = Object.fromEntries(
    (photoResult.data ?? []).map((photo) => [photo.photo_key, {
      destination: photo.destination_name,
      imageUrl: photo.image_url,
      missingReason: photo.missing_reason ?? undefined,
    }]),
  );

  return { destination, regionGroup, regionGuide, photoOverrides };
}

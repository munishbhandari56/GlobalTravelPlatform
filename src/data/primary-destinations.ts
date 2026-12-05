import type { Destination } from "@/data/destinations";
import { destinationGroups } from "@/data/destination-groups";
import { regionGuides } from "@/data/region-guides";
import { groupSlugForRoute } from "@/lib/attraction-navigation";

type PrimaryDestination = Pick<Destination, "slug" | "name" | "intro" | "bestTime" | "heroPhotoKey" | "heroImageUrl"> & {
  groupId: string;
};

const primaryDestinations: PrimaryDestination[] = [
  {
    slug: "shimla",
    groupId: "shimla",
    name: "Shimla",
    intro: "Explore Shimla’s historic Ridge and Mall Road, then use the town as a base for selected nearby hill villages, forest walks and viewpoints.",
    bestTime: "March to June and September to November are generally comfortable for sightseeing. Winter brings cold weather and possible snow; monsoon rain can affect roads and trails.",
    heroPhotoKey: "shimla/ridge.jpg",
  },
  {
    slug: "manali",
    groupId: "manali",
    name: "Manali",
    intro: "A mountain town in the Beas Valley with forested neighbourhoods, riverside scenery and access to nearby valleys. Plan upper Lahaul and Parvati Valley as separate outings.",
    bestTime: "March to June and September to November are popular for town and valley visits. Snow access and outdoor activities are seasonal; monsoon weather can affect roads.",
    heroPhotoKey: "manali/old-manali.jpg",
  },
  {
    slug: "dharamshala",
    groupId: "dharamshala",
    name: "Dharamshala",
    intro: "A Kangra Valley base for Tibetan cultural sites, cedar forests and Dhauladhar views, with nearby towns, viewpoints and trekking routes.",
    bestTime: "March to June and September to November are generally suitable for sightseeing. Monsoon rain can affect trails and roads; high routes are seasonal.",
    heroPhotoKey: "dharamshala/mcleodganj.jpg",
  },
  {
    slug: "dalhousie",
    groupId: "dalhousie-chamba",
    name: "Dalhousie",
    intro: "A hill-town base for heritage walks, forest viewpoints and selected Chamba region excursions. Khajjiar, Kalatop and Chamera Lake are separate outings; Sach Pass is seasonal and requires careful planning.",
    bestTime: "March to June and September to November are generally comfortable for local sightseeing. Snow and monsoon conditions can affect access; Sach Pass is seasonal.",
    heroPhotoKey: "chamba/khajjiar-himachal-pradesh.jpg",
    heroImageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
  },
];

export const primaryDestinationSlugs = primaryDestinations.map(({ slug }) => slug);

export function getPrimaryDestinationBySlug(slug: string): Destination | undefined {
  const primary = primaryDestinations.find((destination) => destination.slug === slug);
  if (!primary) return undefined;

  const group = destinationGroups.find((item) => item.id === primary.groupId);
  if (!group) return undefined;
  const guide = regionGuides[primary.groupId];
  const routesByPlace = new Map(guide?.routes.map((route) => [route.to.toLowerCase(), route]) ?? []);

  return {
    ...primary,
    attractions: group.locations.map((location) => {
      const route = routesByPlace.get(location.name.toLowerCase())
        ?? routesByPlace.get(`${location.name} nature park`.toLowerCase());
      return {
        name: location.name,
        description: location.description,
        photoKey: location.photoKey ?? "",
        distance: route
          ? `${route.distance} from ${route.from}; ${route.time}.`
          : "Distance and travel duration are not verified in the available project sources.",
        explorationTime: location.explorationTime,
        note: location.experience,
      };
    }),
    dayRoutes: (guide?.dayPlans ?? []).map((plan) => ({
      title: `${plan.base} sightseeing outline`,
      base: plan.base,
      start: `Start from ${plan.base}`,
      distance: "See the regional route notes; no complete loop distance is stated.",
      travelTime: plan.travel,
      duration: plan.total,
      note: plan.note ?? "Check road access, weather and daylight locally before travel.",
      stops: plan.route.map((name) => ({
        name,
        transfer: "Travel segment; check current route and conditions locally.",
        timeOnSite: "Allow flexible time; a verified stop duration is not listed.",
      })),
    })),
    multiDayNote: guide?.duration ?? "Allow extra days for out-of-town journeys and seasonal routes; check local road access before travel.",
    sources: guide ? [guide.source] : [],
  };
}

export function getPrimaryGroupSlug(slug: string) {
  const primary = primaryDestinations.find((destination) => destination.slug === slug);
  return primary ? groupSlugForRoute(primary.groupId) : undefined;
}

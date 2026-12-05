import { destinationGroups } from "@/data/destination-groups";
import { destinations } from "@/data/destinations";

export type AttractionDetail = {
  id: string;
  slug: string;
  name: string;
  parentDestinationId: string;
  parentDestinationName: string;
  parentSlugs: string[];
  description: string;
  detailedDescription: string;
  photoKey?: string;
  location?: string;
  coordinates?: { latitude: number; longitude: number };
  distance?: string;
  bestSeason?: string;
  activities: string[];
  travelInformation?: string;
  explorationTime?: string;
  relatedAttractionIds: string[];
  publicationStatus: "published";
};

const groupRouteSlugs: Record<string, string> = {
  "dalhousie-chamba": "dalhousie",
  spiti: "spiti-valley",
};

const primaryNames: Record<string, string> = {
  shimla: "Shimla",
  manali: "Manali",
  dharamshala: "Dharamshala",
  dalhousie: "Dalhousie",
  kinnaur: "Kinnaur",
  "spiti-valley": "Spiti Valley",
};

export function slugifyPlace(name: string) {
  const normalized = name
    .toLowerCase()
    .replace(/\(seasonal\)/g, "")
    .replace(/\(komik\)/g, "")
    .replace(/&/g, " and ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (normalized === "komic") return "komic";
  if (normalized === "the-ridge-shimla") return "ridge";
  if (normalized === "mcleod-ganj") return "mcleodganj";
  return normalized;
}

function attractionSlugForParent(name: string, parentSlug: string) {
  const baseSlug = slugifyPlace(name);
  if (baseSlug === "mall-road" && parentSlug === "kasauli") return "mall-road-kasauli";
  return baseSlug;
}

export function groupSlugForRoute(groupId: string) {
  return groupRouteSlugs[groupId] ?? groupId;
}

export function getParentName(slug: string) {
  return primaryNames[slug] ?? destinations.find((item) => item.slug === slug)?.name ?? slug;
}

function collectAttractionDetails() {
  const records = new Map<string, Omit<AttractionDetail, "relatedAttractionIds">>();

  const add = (record: Omit<AttractionDetail, "relatedAttractionIds">) => {
    const current = records.get(record.slug);
    if (!current) {
      records.set(record.slug, record);
      return;
    }

    if (record.parentSlugs.includes("dalhousie") && !current.parentSlugs.includes("dalhousie")) {
      records.set(record.slug, {
        ...record,
        parentSlugs: [...new Set([...record.parentSlugs, ...current.parentSlugs])],
        photoKey: record.photoKey ?? current.photoKey,
        distance: current.distance ?? record.distance,
        explorationTime: current.explorationTime ?? record.explorationTime,
        activities: record.activities.length ? record.activities : current.activities,
      });
      return;
    }

    records.set(record.slug, {
      ...current,
      parentSlugs: [...new Set([...current.parentSlugs, ...record.parentSlugs])],
      activities: current.activities.length ? current.activities : record.activities,
      photoKey: current.photoKey ?? record.photoKey,
      distance: current.distance ?? record.distance,
      explorationTime: current.explorationTime ?? record.explorationTime,
      detailedDescription: current.detailedDescription || record.detailedDescription,
    });
  };

  for (const destination of destinations) {
    for (const attraction of destination.attractions) {
      const slug = attractionSlugForParent(attraction.name, destination.slug);
      add({
        id: slug,
        slug,
        name: attraction.name,
        parentDestinationId: destination.slug,
        parentDestinationName: destination.name,
        parentSlugs: [destination.slug],
        description: attraction.description,
        detailedDescription: attraction.description,
        photoKey: attraction.photoKey || undefined,
        distance: attraction.distance || undefined,
        activities: [],
        explorationTime: attraction.explorationTime,
        publicationStatus: "published",
      });
    }
  }

  for (const group of destinationGroups) {
    const parentSlug = groupSlugForRoute(group.id);
    for (const location of group.locations) {
      const baseSlug = slugifyPlace(location.name);
      const slug = attractionSlugForParent(location.name, parentSlug);
      const pageDestination = destinations.find((item) => item.slug === baseSlug);
      if (pageDestination) continue;

      add({
        id: slug,
        slug,
        name: location.name,
        parentDestinationId: group.id,
        parentDestinationName: primaryNames[parentSlug] ?? group.title,
        parentSlugs: [parentSlug],
        description: location.description,
        detailedDescription: `${location.description} ${location.experience}`,
        photoKey: location.photoKey,
        activities: location.activities,
        explorationTime: location.explorationTime,
        publicationStatus: "published",
      });
    }
  }

  const allRecords = [...records.values()];
  return allRecords.map((record) => ({
    ...record,
    relatedAttractionIds: allRecords
      .filter((other) => other.slug !== record.slug && other.parentSlugs.some((slug) => record.parentSlugs.includes(slug)))
      .slice(0, 6)
      .map((other) => other.id),
  }));
}

export const attractionDetails = collectAttractionDetails();

export function getAttractionByPath(parentSlug: string, attractionSlug: string) {
  return attractionDetails.find((attraction) => attraction.slug === attractionSlug && attraction.parentSlugs.includes(parentSlug));
}

export function getAttractionHref(parentSlug: string, name: string) {
  const baseSlug = slugifyPlace(name);
  const existingDestination = destinations.find((destination) => destination.slug === baseSlug);
  if (existingDestination) return `/destinations/${existingDestination.slug}`;
  if (primaryNames[baseSlug]) return `/destinations/${baseSlug}`;

  const attraction = attractionDetails.find((item) => item.parentSlugs.includes(parentSlug) && item.name.toLowerCase() === name.toLowerCase())
    ?? attractionDetails.find((item) => item.slug === attractionSlugForParent(name, parentSlug));
  if (!attraction) return `/destinations/${parentSlug}`;
  return `/destinations/${attraction.parentSlugs[0]}/${attraction.slug}`;
}

export function getAttractionById(id: string) {
  return attractionDetails.find((attraction) => attraction.id === id);
}

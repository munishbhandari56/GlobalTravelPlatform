import fs from "node:fs";
import path from "node:path";
import Module from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadTypeScript(relativePath) {
  const filename = path.join(root, relativePath);
  const source = fs.readFileSync(filename, "utf8");
  const javascript = ts.transpile(source, {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
    esModuleInterop: true,
  });
  const loadedModule = new Module(filename);
  loadedModule.filename = filename;
  loadedModule.paths = Module._nodeModulePaths(path.dirname(filename));
  loadedModule._compile(javascript, filename);
  return loadedModule.exports;
}

const { destinationGroups } = loadTypeScript("src/data/destination-groups.ts");
const { destinations: destinationPages, photoCredits } = loadTypeScript("src/data/destinations.ts");
const { regionGuides } = loadTypeScript("src/data/region-guides.ts");

const sqlString = (value) => (value == null ? "null" : `'${String(value).replaceAll("'", "''")}'`);
const sqlArray = (values = []) => `array[${values.map(sqlString).join(", ")}]::text[]`;
const slugify = (value) => value
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

function insert(table, columns, rows, conflictColumns) {
  if (rows.length === 0) return "";
  const keySet = new Set(conflictColumns);
  const updates = columns.filter((column) => !keySet.has(column));
  const values = rows.map((row) => `(${row.join(", ")})`).join(",\n  ");
  const action = updates.length
    ? `do update set ${updates.map((column) => `${column} = excluded.${column}`).join(", ")}`
    : "do nothing";
  return `insert into public.${table} (${columns.join(", ")})\nvalues\n  ${values}\non conflict (${conflictColumns.join(", ")}) ${action};\n`;
}

const groupByDestinationSlug = new Map();
const destinations = [];
for (const [groupIndex, group] of destinationGroups.entries()) {
  for (const [locationIndex, location] of group.locations.entries()) {
    const slug = slugify(location.name);
    if (groupByDestinationSlug.has(slug)) throw new Error(`Duplicate destination slug: ${slug}`);
    groupByDestinationSlug.set(slug, group.id);
    destinations.push({
      slug,
      groupSlug: group.id,
      name: location.name,
      description: location.description,
      experience: location.experience,
      explorationTime: location.explorationTime,
      activities: location.activities,
      photoKey: location.photoKey ?? null,
      displayOrder: locationIndex + 1,
      groupOrder: groupIndex + 1,
    });
  }
}

const groupIds = new Set(destinationGroups.map(({ id }) => id));
const groupForPage = (page) => groupByDestinationSlug.get(page.slug)
  ?? (page.slug === "spiti-valley" ? "spiti" : page.slug === "kinnaur" ? "kinnaur" : null);

for (const page of destinationPages) {
  if (!groupForPage(page)) throw new Error(`No existing destination group for page ${page.slug}`);
  if (!photoCredits[page.heroPhotoKey]) throw new Error(`Missing hero photo record: ${page.heroPhotoKey}`);
  for (const attraction of page.attractions) {
    if (!photoCredits[attraction.photoKey]) throw new Error(`Missing attraction photo record: ${attraction.photoKey}`);
  }
}

const sql = [
  "-- Generated from src/data. Re-run `npm run db:seed:generate` after editing source content.",
  "-- Public image URLs are included for verified reusable photo records; attribution and licence details are stored in photo_rights.",
  "begin;\n",
  insert("destination_groups", ["slug", "title", "display_order"], destinationGroups.map((group, index) => [sqlString(group.id), sqlString(group.title), String(index + 1)]), ["slug"]),
  insert("destination_photos", ["photo_key", "destination_name", "image_url", "missing_reason"], Object.entries(photoCredits).map(([key, photo]) => {
    const license = (photo.license ?? "").toLowerCase();
    const clearedForPublicUse = /^(?:cc0(?:\b|\s)|public domain\b|cc by(?:-sa)?\s+[234]\.0\b)/i.test(license);
    const imageUrl = clearedForPublicUse ? photo.imageUrl : null;
    const fallback = photo.missingReason ?? (imageUrl ? null : `A destination-specific photo for ${photo.destination} with clearly verified free reuse permission is still needed.`);
    return [sqlString(key), sqlString(photo.destination), sqlString(imageUrl), sqlString(fallback)];
  }), ["photo_key"]),
  insert("photo_rights", ["photo_key", "commons_title", "source_page", "photographer", "license", "credit_html", "file_url"], Object.entries(photoCredits).map(([key, photo]) => [sqlString(key), sqlString(photo.commonsTitle), sqlString(photo.sourcePage), sqlString(photo.photographer), sqlString(photo.license), sqlString(photo.credit), sqlString(photo.fileUrl)]), ["photo_key"]),
  insert("destinations", ["slug", "group_slug", "name", "description", "experience", "exploration_time", "activities", "photo_key", "display_order", "is_published"], destinations.map((item) => [sqlString(item.slug), sqlString(item.groupSlug), sqlString(item.name), sqlString(item.description), sqlString(item.experience), sqlString(item.explorationTime), sqlArray(item.activities), sqlString(item.photoKey), String(item.displayOrder), "true"]), ["slug"]),
  insert("destination_pages", ["slug", "group_slug", "destination_slug", "name", "introduction", "best_time", "hero_photo_key", "multi_day_note", "is_published"], destinationPages.map((page) => [sqlString(page.slug), sqlString(groupForPage(page)), sqlString(groupByDestinationSlug.has(page.slug) ? page.slug : null), sqlString(page.name), sqlString(page.intro), sqlString(page.bestTime), sqlString(page.heroPhotoKey), sqlString(page.multiDayNote), "true"]), ["slug"]),
  insert("attractions", ["page_slug", "name", "description", "photo_key", "distance_from_base", "exploration_time", "note", "display_order"], destinationPages.flatMap((page) => page.attractions.map((attraction, index) => [sqlString(page.slug), sqlString(attraction.name), sqlString(attraction.description), sqlString(attraction.photoKey), sqlString(attraction.distance), sqlString(attraction.explorationTime), sqlString(attraction.note), String(index + 1)])), ["page_slug", "name"]),
  insert("day_routes", ["page_slug", "route_key", "title", "base", "start_point", "distance_estimate", "travel_time_estimate", "total_duration", "note", "display_order"], destinationPages.flatMap((page) => page.dayRoutes.map((route, index) => [sqlString(page.slug), sqlString(`route-${index + 1}`), sqlString(route.title), sqlString(route.base), sqlString(route.start), sqlString(route.distance), sqlString(route.travelTime), sqlString(route.duration), sqlString(route.note), String(index + 1)])), ["page_slug", "route_key"]),
  insert("day_route_stops", ["page_slug", "route_key", "stop_order", "name", "transfer", "time_on_site", "description"], destinationPages.flatMap((page) => page.dayRoutes.flatMap((route, routeIndex) => route.stops.map((stop, index) => [sqlString(page.slug), sqlString(`route-${routeIndex + 1}`), String(index + 1), sqlString(stop.name), sqlString(stop.transfer), sqlString(stop.timeOnSite), sqlString(stop.description)]))), ["page_slug", "route_key", "stop_order"]),
  insert("destination_sources", ["page_slug", "label", "url"], destinationPages.flatMap((page) => page.sources.map((source) => [sqlString(page.slug), sqlString(source.label), sqlString(source.url)])), ["page_slug", "url"]),
  insert("region_guides", ["group_slug", "recommended_duration", "route_note", "stay_guidance", "experiences", "safety_guidance", "source_label", "source_url"], Object.entries(regionGuides).map(([groupSlug, guide]) => {
    if (!groupIds.has(groupSlug)) throw new Error(`Region guide ${groupSlug} does not match a destination group`);
    return [sqlString(groupSlug), sqlString(guide.duration), sqlString(guide.routeNote), sqlString(guide.stay), sqlArray(guide.experiences), sqlArray(guide.safety), sqlString(guide.source.label), sqlString(guide.source.url)];
  }), ["group_slug"]),
  insert("region_routes", ["group_slug", "display_order", "from_name", "to_name", "distance_estimate", "travel_time_estimate"], Object.entries(regionGuides).flatMap(([groupSlug, guide]) => guide.routes.map((route, index) => [sqlString(groupSlug), String(index + 1), sqlString(route.from), sqlString(route.to), sqlString(route.distance), sqlString(route.time)])), ["group_slug", "display_order"]),
  insert("region_day_plans", ["group_slug", "plan_order", "base", "route", "travel_guidance", "exploration_guidance", "total_duration", "overnight_location", "note"], Object.entries(regionGuides).flatMap(([groupSlug, guide]) => guide.dayPlans.map((plan, index) => [sqlString(groupSlug), String(index + 1), sqlString(plan.base), sqlArray(plan.route), sqlString(plan.travel), sqlString(plan.explore), sqlString(plan.total), sqlString(plan.overnight), sqlString(plan.note)])), ["group_slug", "plan_order"]),
  "commit;\n",
].filter(Boolean).join("\n");

const outputPath = path.join(root, "supabase", "seed.sql");
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, sql, "utf8");

console.log(`Generated ${path.relative(root, outputPath)} from ${destinationGroups.length} groups, ${destinations.length} locations, ${destinationPages.length} detail pages, ${destinationPages.reduce((total, page) => total + page.attractions.length, 0)} attractions, ${Object.keys(photoCredits).length} photo records and ${Object.keys(regionGuides).length} regional guides.`);

const requestsByIp = new Map<string, number>();

type GeocoderItem = {
  lat?: string;
  lon?: string;
  name?: string;
  display_name?: string;
  address?: Record<string, string>;
};

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

function getGeocoderUrl(path: "search" | "reverse") {
  const configuredBase = process.env.MAP_GEOCODING_URL?.trim();
  if (!configuredBase) return null;
  try {
    const base = new URL(configuredBase);
    if (base.protocol !== "https:" && base.protocol !== "http:") return null;
    base.pathname = `${base.pathname.replace(/\/$/, "")}/${path}`;
    return base;
  } catch {
    return null;
  }
}

function mapResult(item: GeocoderItem) {
  const latitude = Number(item.lat);
  const longitude = Number(item.lon);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90 || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) return null;
  const address = typeof item.display_name === "string" ? item.display_name.slice(0, 500) : undefined;
  const name = (typeof item.name === "string" && item.name.trim()) || address?.split(",")[0] || "Selected place";
  return { name: name.slice(0, 160), address, latitude, longitude };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("query")?.trim();
  const latitudeText = url.searchParams.get("latitude");
  const longitudeText = url.searchParams.get("longitude");
  const isReverse = latitudeText !== null || longitudeText !== null;

  if (query && (query.length < 2 || query.length > 160)) return jsonError("Search text must be between 2 and 160 characters.", 400);
  if (Boolean(query) === isReverse) return jsonError("Provide either place search text or a coordinate pair.", 400);

  const geocoderUrl = getGeocoderUrl(isReverse ? "reverse" : "search");
  if (!geocoderUrl) {
    return jsonError("Place search is not configured. Choose a suggested city or pin the map manually.", 503);
  }

  let target: URL;
  if (isReverse) {
    const latitude = Number(latitudeText);
    const longitude = Number(longitudeText);
    if (latitudeText === null || longitudeText === null || !Number.isFinite(latitude) || latitude < -90 || latitude > 90 || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      return jsonError("A valid latitude and longitude are required.", 400);
    }
    target = geocoderUrl;
    target.searchParams.set("format", "jsonv2");
    target.searchParams.set("lat", String(latitude));
    target.searchParams.set("lon", String(longitude));
    target.searchParams.set("zoom", "18");
    target.searchParams.set("addressdetails", "1");
  } else {
    target = geocoderUrl;
    target.searchParams.set("format", "jsonv2");
    target.searchParams.set("q", query!);
    target.searchParams.set("limit", "6");
    target.searchParams.set("addressdetails", "1");
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientKey = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const previousRequest = requestsByIp.get(clientKey) ?? 0;
  if (now - previousRequest < 1_000) return jsonError("Please wait a moment before searching again.", 429);
  requestsByIp.set(clientKey, now);
  if (requestsByIp.size > 2_000) {
    for (const [key, timestamp] of requestsByIp) if (now - timestamp > 60_000) requestsByIp.delete(key);
  }

  try {
    const headers = new Headers({ Accept: "application/json", "User-Agent": "GlobalTravelPlatform/1.0 (journey location search)" });
    const apiKey = process.env.MAP_GEOCODING_API_KEY?.trim();
    if (apiKey) headers.set("Authorization", `Bearer ${apiKey}`);
    const response = await fetch(target, { headers, cache: "no-store", signal: AbortSignal.timeout(8_000) });
    if (!response.ok) return jsonError("The place search provider could not complete this request.", 502);
    const data: unknown = await response.json();
    if (isReverse) {
      const result = data && typeof data === "object" ? mapResult(data as GeocoderItem) : null;
      return Response.json({ result }, { headers: { "Cache-Control": "no-store" } });
    }
    if (!Array.isArray(data)) return jsonError("The place search provider returned an unexpected response.", 502);
    const results = data.map((item) => item && typeof item === "object" ? mapResult(item as GeocoderItem) : null).filter((item) => item !== null).slice(0, 6);
    return Response.json({ results }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return jsonError("Place search is temporarily unavailable. You can still pin a location manually.", 502);
  }
}

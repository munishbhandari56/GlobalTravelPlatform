import { Resend } from "resend";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const allowedTravellerCounts = new Set(["1 Traveler", "2 Travelers", "3 Travelers", "4 Travelers", "5+ Travelers"]);
const allowedTravellerTypes = new Set(["Family", "Friends", "Couple", "Solo"]);
const allowedPaces = new Set(["Relaxed", "Balanced", "Fast"]);
const allowedInterests = new Set(["Nature and culture", "Trekking and outdoors", "Heritage and temples", "Food and local life"]);
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type EnquiryInput = {
  idempotencyKey?: unknown;
  contactName?: unknown;
  contactEmail?: unknown;
  contactPhone?: unknown;
  requestedDestination?: unknown;
  travelDate?: unknown;
  travellerCount?: unknown;
  startLocation?: unknown;
  startLocationAddress?: unknown;
  startLocationLatitude?: unknown;
  startLocationLongitude?: unknown;
  startLocationSource?: unknown;
  tripDays?: unknown;
  travellerType?: unknown;
  interests?: unknown;
  travelPace?: unknown;
  budgetPreference?: unknown;
  itineraryDraft?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
};

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
  return normalized.length > 0 && normalized.length <= maxLength ? normalized : null;
}

function validTravelDate(value: unknown): string | null | false {
  if (value === "") return null;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value ? false : value;
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return jsonError("Request origin is not allowed.", 403);

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 20_000) return jsonError("The enquiry is too large.", 413);

  let input: EnquiryInput;
  try {
    const rawBody = await request.text();
    if (rawBody.length > 20_000) return jsonError("The enquiry is too large.", 413);
    input = JSON.parse(rawBody) as EnquiryInput;
  } catch {
    return jsonError("A valid JSON enquiry is required.", 400);
  }

  // A filled honeypot is treated like success to avoid teaching simple bots the field name.
  if (typeof input.companyWebsite === "string" && input.companyWebsite.trim()) {
    return Response.json({ success: true, emailStatus: "not_configured" }, { status: 202, headers: { "Cache-Control": "no-store" } });
  }

  const idempotencyKey = typeof input.idempotencyKey === "string" && uuidPattern.test(input.idempotencyKey) ? input.idempotencyKey : null;
  const contactName = cleanText(input.contactName, 120);
  const contactEmail = cleanText(input.contactEmail, 254)?.toLowerCase() ?? null;
  const contactPhone = input.contactPhone === "" || input.contactPhone == null ? null : cleanText(input.contactPhone, 32);
  const requestedDestination = cleanText(input.requestedDestination, 160);
  const startLocation = input.startLocation === "" || input.startLocation == null ? null : cleanText(input.startLocation, 120);
  const startLocationAddress = input.startLocationAddress === "" || input.startLocationAddress == null ? null : cleanText(input.startLocationAddress, 500);
  const startLocationLatitude = input.startLocationLatitude == null ? null : typeof input.startLocationLatitude === "number" && Number.isFinite(input.startLocationLatitude) && input.startLocationLatitude >= -90 && input.startLocationLatitude <= 90 ? input.startLocationLatitude : false;
  const startLocationLongitude = input.startLocationLongitude == null ? null : typeof input.startLocationLongitude === "number" && Number.isFinite(input.startLocationLongitude) && input.startLocationLongitude >= -180 && input.startLocationLongitude <= 180 ? input.startLocationLongitude : false;
  const startLocationSource = input.startLocationSource == null || input.startLocationSource === "" ? null : input.startLocationSource === "dropdown" || input.startLocationSource === "map" ? input.startLocationSource : false;
  const hasMapCoordinates = startLocationLatitude !== null || startLocationLongitude !== null;
  const budgetPreference = input.budgetPreference === "" || input.budgetPreference == null ? null : cleanText(input.budgetPreference, 200);
  const itineraryDraft = typeof input.itineraryDraft === "string" ? input.itineraryDraft.replace(/\u0000/g, "").trim() : "";
  const travelDate = validTravelDate(input.travelDate);
  const tripDays = typeof input.tripDays === "number" && Number.isInteger(input.tripDays) && input.tripDays >= 1 && input.tripDays <= 365 ? input.tripDays : null;
  const travellerCount = typeof input.travellerCount === "string" && allowedTravellerCounts.has(input.travellerCount) ? input.travellerCount : null;
  const travellerType = typeof input.travellerType === "string" && allowedTravellerTypes.has(input.travellerType) ? input.travellerType : null;
  const travelPace = typeof input.travelPace === "string" && allowedPaces.has(input.travelPace) ? input.travelPace : null;
  const interests = typeof input.interests === "string" && allowedInterests.has(input.interests) ? input.interests : null;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !idempotencyKey || !contactName || !contactEmail || !emailPattern.test(contactEmail)
    || (input.contactPhone != null && input.contactPhone !== "" && !contactPhone)
    || !requestedDestination || (input.startLocation != null && input.startLocation !== "" && !startLocation)
    || (input.startLocationAddress != null && input.startLocationAddress !== "" && !startLocationAddress)
    || startLocationLatitude === false || startLocationLongitude === false || startLocationSource === false
    || (hasMapCoordinates && (startLocationLatitude === null || startLocationLongitude === null || startLocationSource !== "map" || !startLocation))
    || (startLocationSource === "map" && !hasMapCoordinates)
    || (input.budgetPreference != null && input.budgetPreference !== "" && !budgetPreference)
    || !itineraryDraft || itineraryDraft.length > 12_000 || travelDate === false || !tripDays
    || !travellerCount || !travellerType || !travelPace || !interests || input.consent !== true
  ) {
    return jsonError("Please check the required contact and trip details, then try again.", 400);
  }

  const supabase = createSupabaseAdminClient();
  if (!supabase) return jsonError("The enquiry service is not configured yet.", 503);

  const now = new Date().toISOString();
  const { data: inserted, error: insertError } = await supabase
    .from("enquiries")
    .insert({
      idempotency_key: idempotencyKey,
      contact_name: contactName,
      contact_email: contactEmail,
      contact_phone: contactPhone,
      requested_destination: requestedDestination,
      travel_date: travelDate,
      traveller_count: travellerCount,
      start_location: startLocation,
      start_location_address: startLocationAddress,
      start_location_latitude: startLocationLatitude,
      start_location_longitude: startLocationLongitude,
      start_location_source: startLocationSource,
      trip_days: tripDays,
      traveller_type: travellerType,
      interests,
      travel_pace: travelPace,
      budget_preference: budgetPreference,
      itinerary_draft: itineraryDraft,
      contact_consent: true,
      consented_at: now,
    })
    .select("id")
    .single();

  if (insertError) {
    if (insertError.code === "23505") {
      const { data: existing } = await supabase.from("enquiries").select("id,email_status").eq("idempotency_key", idempotencyKey).maybeSingle();
      if (existing) {
        return Response.json({ success: true, duplicate: true, emailStatus: existing.email_status }, { headers: { "Cache-Control": "no-store" } });
      }
    }
    console.error(`[enquiries] Database insert failed: ${insertError.code ?? "unknown error"}`);
    return jsonError("We could not save your enquiry. Please try again shortly.", 503);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const notificationEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL;

  if (!apiKey || !from || !notificationEmail || !inserted) {
    await supabase.from("enquiries").update({ email_status: "not_configured" }).eq("id", inserted.id);
    return Response.json({ success: true, emailStatus: "not_configured" }, { status: 201, headers: { "Cache-Control": "no-store" } });
  }

  const resend = new Resend(apiKey);
  const subject = `Trip enquiry: ${requestedDestination}`;
  const customerMessage = [
    `Hello ${contactName},`,
    "",
    `We received your travel enquiry for ${requestedDestination}. Our team will follow up using the contact details you provided. This is an enquiry only; no booking has been confirmed.`,
    "",
    `Travel date: ${travelDate ?? "Flexible"}`,
    `Trip length: ${tripDays} day(s)`,
    "",
    "Your trip outline:",
    itineraryDraft,
  ].join("\n");
  const teamMessage = [
    `New trip enquiry (${inserted.id})`,
    `Name: ${contactName}`,
    `Email: ${contactEmail}`,
    `Phone: ${contactPhone ?? "Not provided"}`,
    `Destination: ${requestedDestination}`,
    `Travel date: ${travelDate ?? "Flexible"}`,
    `Starting from: ${startLocation ?? "Not specified"}`,
    ...(startLocationSource === "map" ? [
      `Starting location address: ${startLocationAddress ?? "Not available"}`,
      `Starting location coordinates: ${startLocationLatitude}, ${startLocationLongitude}`,
    ] : []),
    ...(startLocationSource ? [`Starting location selected via: ${startLocationSource}`] : []),
    `Trip length: ${tripDays} day(s) · Travellers: ${travellerCount} · Type: ${travellerType}`,
    `Interests: ${interests} · Pace: ${travelPace} · Budget: ${budgetPreference ?? "Not specified"}`,
    "",
    "Suggested itinerary:",
    itineraryDraft,
  ].join("\n");

  const [customerResult, teamResult] = await Promise.allSettled([
    resend.emails.send({ from, to: contactEmail, subject: `We received your ${requestedDestination} travel enquiry`, text: customerMessage }),
    resend.emails.send({ from, to: notificationEmail, subject, text: teamMessage }),
  ]);
  const customerSent = customerResult.status === "fulfilled" && !customerResult.value.error;
  const teamSent = teamResult.status === "fulfilled" && !teamResult.value.error;
  const emailStatus = customerSent && teamSent ? "sent" : customerSent || teamSent ? "partial" : "failed";

  if (!customerSent || !teamSent) console.error(`[enquiries] Email delivery status: ${emailStatus}`);

  await supabase.from("enquiries").update({
    email_status: emailStatus,
    customer_email_sent_at: customerSent ? new Date().toISOString() : null,
    team_email_sent_at: teamSent ? new Date().toISOString() : null,
  }).eq("id", inserted.id);

  return Response.json({ success: true, emailStatus }, { status: 201, headers: { "Cache-Control": "no-store" } });
}

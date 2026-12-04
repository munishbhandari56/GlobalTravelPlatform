import { getPublishedDestinationCards } from "@/lib/destination-content";

export async function GET() {
  const destinations = await getPublishedDestinationCards();

  if (!destinations) {
    return Response.json(
      { error: "Destination data is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(
    { destinations },
    { headers: { "Cache-Control": "no-store" } },
  );
}

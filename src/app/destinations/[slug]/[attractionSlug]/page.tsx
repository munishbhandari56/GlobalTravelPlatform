import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3, MapPin, Mountain } from "lucide-react";
import { getDestinationBySlug } from "@/data/destinations";
import { getPrimaryDestinationBySlug } from "@/data/primary-destinations";
import { PhotoFrame } from "@/components/photo-frame";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { attractionDetails, getAttractionById, getAttractionByPath } from "@/lib/attraction-navigation";

type RouteParams = { params: Promise<{ slug: string; attractionSlug: string }> };

export function generateStaticParams() {
  return attractionDetails.map((attraction) => ({
    slug: attraction.parentSlugs[0],
    attractionSlug: attraction.slug,
  }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug, attractionSlug } = await params;
  const attraction = getAttractionByPath(slug, attractionSlug);
  if (!attraction) return { title: "Place not found | Himalayan Trails" };

  const canonical = `/destinations/${attraction.parentSlugs[0]}/${attraction.slug}`;
  return {
    title: `${attraction.name} near ${attraction.parentDestinationName} | Himalayan Trails`,
    description: attraction.description,
    alternates: { canonical },
    openGraph: { title: `${attraction.name} | Himalayan Trails`, description: attraction.description },
  };
}

export default async function AttractionPage({ params }: RouteParams) {
  const { slug, attractionSlug } = await params;
  const attraction = getAttractionByPath(slug, attractionSlug);
  if (!attraction || attraction.publicationStatus !== "published") notFound();

  const parentSlug = attraction.parentSlugs[0];
  const parentDestination = getDestinationBySlug(parentSlug) ?? getPrimaryDestinationBySlug(parentSlug);
  const returnSlug = parentDestination ? parentSlug : attraction.parentSlugs[0];
  const returnName = parentDestination?.name ?? attraction.parentDestinationName;
  const related = attraction.relatedAttractionIds
    .map((id) => getAttractionById(id))
    .filter((item): item is NonNullable<typeof item> => item?.publicationStatus === "published")
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-8 lg:pt-12">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-forest">Home</Link><span aria-hidden="true">/</span>
          <Link href={`/destinations/${returnSlug}`} className="hover:text-forest">{returnName}</Link><span aria-hidden="true">/</span>
          <span aria-current="page" className="font-semibold text-ink">{attraction.name}</span>
        </nav>

        <div className="grid overflow-hidden rounded-3xl bg-ink shadow-xl lg:grid-cols-[1.15fr_0.85fr]">
          <PhotoFrame photoKey={attraction.photoKey} alt={`${attraction.name}, Himachal Pradesh`} priority className="min-h-[300px] sm:min-h-[420px] lg:min-h-[520px]" />
          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Himachal Pradesh · Place guide</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{attraction.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80">{attraction.description}</p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/70">{attraction.detailedDescription}</p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <MapPin size={20} className="mt-0.5 shrink-0 text-gold" />
              <div><p className="text-sm font-extrabold">Associated base</p><p className="mt-1 text-sm leading-6 text-white/75">{returnName}, Himachal Pradesh</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-14 lg:grid-cols-[1fr_0.75fr] lg:px-8">
        <div className="space-y-7">
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
            <h2 className="text-2xl font-black text-ink">Plan your visit</h2>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-sage-pale p-4"><dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-forest"><Mountain size={15} /> Location</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{attraction.location ?? `${returnName} area, Himachal Pradesh`}</dd></div>
              <div className="rounded-xl bg-sage-pale p-4"><dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-forest"><Clock3 size={15} /> Time to explore</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{attraction.explorationTime ?? "A verified exploration estimate is not available."}</dd></div>
              <div className="rounded-xl bg-sage-pale p-4 sm:col-span-2"><dt className="text-xs font-extrabold uppercase tracking-wide text-forest">Distance and travel information</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{attraction.travelInformation ?? attraction.distance ?? "Distance and travel duration are not verified in the available project data."} Mountain travel times vary with weather, traffic, road conditions and stops.</dd></div>
              <div className="rounded-xl bg-sage-pale p-4 sm:col-span-2"><dt className="text-xs font-extrabold uppercase tracking-wide text-forest">Best time to visit</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{attraction.bestSeason ?? parentDestination?.bestTime ?? "Check the associated destination guide for seasonal advice."}</dd></div>
            </dl>
          </article>

          {attraction.activities.length > 0 && <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
            <h2 className="text-2xl font-black text-ink">Activities and experiences</h2>
            <ul className="mt-4 flex flex-wrap gap-2">{attraction.activities.map((activity) => <li key={activity} className="rounded-full border border-slate-200 bg-ivory px-3 py-2 text-sm font-semibold text-slate-600">{activity}</li>)}</ul>
          </article>}

          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
            <h2 className="font-extrabold text-ink">Before you go</h2>
            <p className="mt-2 text-sm leading-6 text-slate-700">Use the parent destination guide for current regional safety notes. Check local road, trail, weather and seasonal access before travelling; do not rely on estimates as live navigation guidance.</p>
          </aside>
        </div>

        <aside className="h-fit rounded-2xl bg-ink p-6 text-white shadow-sm sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold">Continue exploring</p>
          <h2 className="mt-2 text-2xl font-black">Nearby places</h2>
          {related.length ? <ul className="mt-5 divide-y divide-white/15">{related.map((item) => <li key={item.id} className="py-3 first:pt-0 last:pb-0"><Link href={`/destinations/${item.parentSlugs[0]}/${item.slug}`} className="flex items-center justify-between gap-3 text-sm font-bold text-white/90 hover:text-gold">{item.name}<ArrowRight size={16} className="shrink-0" /></Link></li>)}</ul> : <p className="mt-3 text-sm leading-6 text-white/70">More nearby place details will be added as verified content becomes available.</p>}
          <Link href={`/destinations/${returnSlug}`} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10"><ArrowLeft size={16} /> Back to {returnName}</Link>
          <Link href={`/?destination=${encodeURIComponent(attraction.name)}#search`} className="button-primary mt-3 w-full">Enquire about this place</Link>
        </aside>
      </section>

      <SiteFooter />
    </main>
  );
}

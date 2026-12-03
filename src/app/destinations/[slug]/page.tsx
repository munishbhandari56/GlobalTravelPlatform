import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin, Mountain, Route } from "lucide-react";
import { destinations, getDestinationBySlug, photoCredits, type DestinationPhoto } from "@/data/destinations";

type RouteParams = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  return {
    title: destination ? `${destination.name} | Himalayan Trails` : "Destination | Himalayan Trails",
    description: destination?.intro,
  };
}

function getPhoto(photoKey: string): DestinationPhoto | undefined {
  return photoCredits[photoKey];
}

function PhotoCredit({ photo }: { photo: DestinationPhoto }) {
  if (!photo.sourcePage) return null;

  const photographer = (photo.photographer ?? "Wikimedia Commons contributor")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return (
    <p className="mt-2 text-[11px] leading-4 text-slate-500">
      Photo: {photographer || "Wikimedia Commons contributor"}
      {photo.license ? ` · ${photo.license}` : ""} ·{" "}
      <a href={photo.sourcePage} target="_blank" rel="noreferrer" className="font-semibold text-[#1f6b57] underline underline-offset-2">
        Source and license
      </a>
    </p>
  );
}

function PhotoFrame({ photoKey, alt, priority = false, className = "" }: { photoKey: string; alt: string; priority?: boolean; className?: string }) {
  const photo = getPhoto(photoKey);

  return (
    <div className={`relative overflow-hidden bg-[#e8eee9] ${className}`}>
      {photo?.imageUrl ? (
        <Image
          src={photo.imageUrl}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 1100px"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 px-6 text-center text-[#456354]" role="img" aria-label={`Photograph needed: ${alt}`}>
          <Mountain size={28} aria-hidden="true" />
          <span className="max-w-sm text-sm font-semibold">{photo?.missingReason ?? `A verified photograph for ${alt} is still needed.`}</span>
        </div>
      )}
    </div>
  );
}

export default async function DestinationPage({ params }: RouteParams) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) notFound();

  const heroPhoto = getPhoto(destination.heroPhotoKey);

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-[#24313a]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link href="/#destinations" className="flex items-center gap-2 text-sm font-bold text-[#1f6b57] transition hover:text-[#12304a]">
            <ArrowLeft size={17} /> All destinations
          </Link>
          <Link href="/" className="text-lg font-extrabold tracking-tight text-[#12304a]">Himalayan Trails</Link>
          <Link href="/#search" className="rounded-lg bg-[#1f6b57] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#174f40]">Plan your trip</Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 lg:px-8 lg:pt-12">
        <div className="mb-5 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#1f6b57]">Home</Link>
          <span>/</span>
          <Link href="/#destinations" className="hover:text-[#1f6b57]">Destinations</Link>
          <span>/</span>
          <span className="font-semibold text-[#12304a]">{destination.name}</span>
        </div>

        <div className="grid overflow-hidden rounded-3xl bg-[#12304a] shadow-xl lg:grid-cols-[1.2fr_0.8fr]">
          <PhotoFrame photoKey={destination.heroPhotoKey} alt={`${destination.name}, Himachal Pradesh`} priority className="min-h-[300px] sm:min-h-[420px] lg:min-h-[520px]" />
          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#f3bd60]">Himachal Pradesh · Destination guide</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">{destination.name}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80">{destination.intro}</p>
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-4">
              <CalendarDays size={20} className="mt-0.5 shrink-0 text-[#f3bd60]" />
              <div>
                <p className="text-sm font-extrabold">Best time to visit</p>
                <p className="mt-1 text-sm leading-6 text-white/75">{destination.bestTime}</p>
              </div>
            </div>
            {heroPhoto && <PhotoCredit photo={heroPhoto} />}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">Plan your stops</p>
          <h2 className="mt-3 text-3xl font-black text-[#12304a] md:text-4xl">Nearby attractions</h2>
          <p className="mt-3 leading-7 text-slate-500">Distances use the base named on each page. Mountain road timings are estimates; check local access, weather and daylight before setting out.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destination.attractions.map((attraction) => {
            const photo = getPhoto(attraction.photoKey);
            return (
              <article key={attraction.name} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <PhotoFrame photoKey={attraction.photoKey} alt={`${attraction.name} near ${destination.name}`} className="h-52" />
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-[#12304a]">{attraction.name}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{attraction.description}</p>
                  <p className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-[#1f6b57]" />
                    <span><strong className="text-[#24313a]">From base:</strong> {attraction.distance}{attraction.note ? ` ${attraction.note}` : ""}</span>
                  </p>
                  {photo?.imageUrl && <PhotoCredit photo={photo} />}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9 max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">A sensible day on the road</p>
            <h2 className="mt-3 text-3xl font-black text-[#12304a] md:text-4xl">Suggested one-day sightseeing</h2>
            <p className="mt-3 leading-7 text-slate-500">Routes are designed around a practical base. Stop order, travel time and access can change with roadworks, weather and seasonal closures.</p>
          </div>

          <div className="grid gap-7 xl:grid-cols-2">
            {destination.dayRoutes.map((route) => (
              <article key={route.title} className="rounded-3xl border border-slate-200 bg-[#f7f8f5] p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#e6f0e9] px-3 py-1.5 text-xs font-extrabold text-[#1f6b57]"><Route size={14} /> One-day route</span>
                    <h3 className="mt-4 text-xl font-black text-[#12304a]">{route.title}</h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-slate-600"><MapPin size={14} /> Base: {route.base}</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Start</p>
                    <p className="mt-1 text-sm font-semibold text-[#24313a]">{route.start}</p>
                  </div>
                  <div className="rounded-xl bg-white p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Total duration</p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#24313a]"><Clock3 size={15} className="text-[#1f6b57]" />{route.duration}</p>
                  </div>
                  <div className="rounded-xl bg-white p-4 sm:col-span-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">Distance and travel time</p>
                    <p className="mt-1 text-sm leading-6 text-[#24313a]">{route.distance} {route.travelTime}</p>
                  </div>
                </div>

                <ol className="mt-6 space-y-0">
                  {route.stops.map((stop, index) => (
                    <li key={`${stop.name}-${index}`} className="relative grid grid-cols-[34px_1fr] gap-3 pb-6 last:pb-0">
                      {index < route.stops.length - 1 && <span className="absolute bottom-0 left-[16px] top-8 w-px bg-[#cbd8d0]" aria-hidden="true" />}
                      <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#1f6b57] text-xs font-extrabold text-white">{index + 1}</span>
                      <div className="rounded-xl bg-white p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-extrabold text-[#12304a]">{stop.name}</h4>
                          <span className="text-xs font-bold text-[#1f6b57]">{stop.timeOnSite}</span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{stop.transfer}</p>
                        {stop.description && <p className="mt-2 text-sm leading-6 text-slate-600">{stop.description}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 rounded-xl border border-[#edd6a9] bg-[#fff8e9] p-4 text-sm leading-6 text-[#65502d]">{route.note}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#12304a] p-6 text-white sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f3bd60]">Allow more time where needed</p>
            <p className="mt-3 max-w-4xl leading-7 text-white/85">{destination.multiDayNote}</p>
          </div>

          <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h3 className="font-extrabold text-[#12304a]">Travel planning sources</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">Distances are drawn from the sources below where published. Drive durations not stated by those sources are identified as planning estimates, not live navigation data.</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {destination.sources.map((source) => (
                <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="font-bold text-[#1f6b57] underline decoration-[#9db8aa] underline-offset-4 hover:text-[#12304a]">{source.label} <ArrowRight size={14} className="inline" /></a></li>
              ))}
            </ul>
          </div>

          <div className="mt-10 text-center">
            <Link href="/#destinations" className="inline-flex items-center gap-2 rounded-xl bg-[#1f6b57] px-7 py-4 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#174f40]">
              <ArrowLeft size={17} /> Return to all destinations
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#091d2c] px-5 py-7 text-center text-sm text-white/65">
        <Link href="/#destinations" className="inline-flex items-center gap-2 font-bold text-white hover:text-[#f3bd60]">Explore all Himachal destinations <ArrowRight size={15} /></Link>
      </footer>
    </main>
  );
}

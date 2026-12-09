
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { destinations as destinationGuides, photoCredits } from "@/data/destinations";
import { primaryDestinationSlugs, getPrimaryDestinationBySlug } from "@/data/primary-destinations";
import { getDestinationGroupForSlug } from "@/data/destination-groups";
import { PhotoCreditsDisclosure } from "@/components/photo-credits-disclosure";
import { HeroBackgroundSlideshow } from "@/components/hero-background-slideshow";
import { JourneySearchSelect, type JourneyOption } from "@/components/journey-search-select";
import { StartingLocationMapModal, type JourneyMapLocation, type JourneyMapKnownLocation } from "@/components/starting-location-map-modal";
import { JourneyDateRangePicker } from "@/components/journey-date-range-picker";
import { JourneyTravelerPicker } from "@/components/journey-traveler-picker";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { regionGuides } from "@/data/region-guides";
import {
  MapPin,
  CalendarDays,
  Users,
  Mountain,
  Hotel,
  Car,
  Compass,
  Map as MapIcon,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Copy,
  Send,
  ChevronDown,
  Leaf,
  Gauge,
  Wallet,
  Award,
} from "lucide-react";

const destinations = [
  { slug: "shimla", name: "Shimla", region: "Himachal Pradesh", image: "photo-1597074866923-dc0589150358", tag: "Hill Station", description: "Colonial charm, pine-scented walks and mountain views from the Queen of Hills.", dayTrip: "Pair with Kufri for an easy day out." },
  { slug: "manali", name: "Manali", region: "Himachal Pradesh", image: "photo-1626621341517-bbf3d9990a23", tag: "Popular", description: "A lively mountain escape with riverside cafés, forest trails and alpine scenery.", dayTrip: "Solang Valley makes a popular day trip." },
  { slug: "dharamshala", name: "Dharamshala", region: "Himachal Pradesh", image: "photo-1655469795982-40b85d7faf92", tag: "Culture & Nature", description: "Find Tibetan culture, cedar forests and far-reaching views of the Dhauladhar range.", dayTrip: "McLeod Ganj is a nearby half-day visit." },
  { slug: "dalhousie", name: "Dalhousie", region: "Himachal Pradesh", image: "photo-1500530855697-b586d89ba3ee", tag: "Scenic Escape", description: "A peaceful hill town of old-world streets, meadows and grand Himalayan panoramas.", dayTrip: "Khajjiar is a classic day trip nearby." },
];

const journeyDestinationOptions: JourneyOption[] = [
  ...primaryDestinationSlugs.flatMap((slug) => {
    const destination = getPrimaryDestinationBySlug(slug);
    return destination ? [{ value: destination.slug, label: destination.name, detail: "Himachal Pradesh · Regional guide" }] : [];
  }),
  ...destinationGuides.map((destination) => ({
    value: destination.slug,
    label: destination.name,
    detail: "Himachal Pradesh · Destination guide",
  })),
];

const startingLocationOptions: (JourneyOption & { latitude: number; longitude: number })[] = [
  { value: "Chandigarh", label: "Chandigarh", detail: "Chandigarh", latitude: 30.7333, longitude: 76.7794 },
  { value: "Delhi", label: "Delhi", detail: "Delhi NCR", latitude: 28.6139, longitude: 77.209 },
  { value: "Shimla", label: "Shimla", detail: "Himachal Pradesh", latitude: 31.1048, longitude: 77.1734 },
  { value: "Manali", label: "Manali", detail: "Himachal Pradesh", latitude: 32.2432, longitude: 77.1892 },
  { value: "Dharamshala", label: "Dharamshala", detail: "Himachal Pradesh", latitude: 32.219, longitude: 76.3234 },
  { value: "Pathankot", label: "Pathankot", detail: "Punjab", latitude: 32.2643, longitude: 75.6421 },
  { value: "Kalka", label: "Kalka", detail: "Haryana", latitude: 30.8398, longitude: 76.9322 },
  { value: "Amritsar", label: "Amritsar", detail: "Punjab", latitude: 31.634, longitude: 74.8723 },
  { value: "Jalandhar", label: "Jalandhar", detail: "Punjab", latitude: 31.326, longitude: 75.5762 },
  { value: "Ludhiana", label: "Ludhiana", detail: "Punjab", latitude: 30.9009, longitude: 75.8573 },
  { value: "Dehradun", label: "Dehradun", detail: "Uttarakhand", latitude: 30.3165, longitude: 78.0322 },
  { value: "Jammu", label: "Jammu", detail: "Jammu and Kashmir", latitude: 32.7266, longitude: 74.857 },
  { value: "Ambala", label: "Ambala", detail: "Haryana", latitude: 30.3782, longitude: 76.7767 },
  { value: "Karnal", label: "Karnal", detail: "Haryana", latitude: 29.6857, longitude: 76.9905 },
  { value: "Panipat", label: "Panipat", detail: "Haryana", latitude: 29.3909, longitude: 76.9635 },
  { value: "Meerut", label: "Meerut", detail: "Uttar Pradesh", latitude: 28.9845, longitude: 77.7064 },
  { value: "Noida", label: "Noida", detail: "Delhi NCR", latitude: 28.5355, longitude: 77.391 },
  { value: "Gurugram", label: "Gurugram", detail: "Delhi NCR", latitude: 28.4595, longitude: 77.0266 },
  { value: "Agra", label: "Agra", detail: "Uttar Pradesh", latitude: 27.1767, longitude: 78.0081 },
  { value: "Lucknow", label: "Lucknow", detail: "Uttar Pradesh", latitude: 26.8467, longitude: 80.9462 },
  { value: "Haridwar", label: "Haridwar", detail: "Uttarakhand", latitude: 29.9457, longitude: 78.1642 },
  { value: "Rishikesh", label: "Rishikesh", detail: "Uttarakhand", latitude: 30.0869, longitude: 78.2676 },
  { value: "Srinagar", label: "Srinagar", detail: "Jammu and Kashmir", latitude: 34.0837, longitude: 74.7973 },
  { value: "Jaipur", label: "Jaipur", detail: "Rajasthan", latitude: 26.9124, longitude: 75.7873 },
];

const primaryGuideIds: Record<string, string> = {
  shimla: "shimla",
  manali: "manali",
  dharamshala: "dharamshala",
  dalhousie: "dalhousie-chamba",
};

const tripDurationOptions = [
  ...Array.from({ length: 15 }, (_, index) => `${index + 1} day${index === 0 ? "" : "s"}`),
  "16–20 days",
  "21–30 days",
  "30+ days",
];

function totalTravelerLabel(total: number) {
  if (total >= 5) return "5+ Travelers";
  return `${total} ${total === 1 ? "Traveler" : "Travelers"}`;
}

function findJourneyDestination(value: string) {
  const normalized = value.trim().toLocaleLowerCase();
  return journeyDestinationOptions.find((option) =>
    option.value.toLocaleLowerCase() === normalized || option.label.toLocaleLowerCase() === normalized,
  );
}

const moreDestinations = [
  { name: "Kasol", slug: "kasol", photoKey: "kasol/kasol.jpg", description: "Riverside cafés and pine forests in the Parvati Valley.", tripNote: "A relaxed day visit from Manali or Kullu; allow extra time for road conditions." },
  { name: "Kasauli", slug: "kasauli", photoKey: "kasauli/kasauli.jpg", description: "Quiet colonial lanes, oak woods and sunset views in the lower Himalayas.", tripNote: "An easy day out from Shimla or Chandigarh." },
  { name: "Kullu", slug: "kullu", photoKey: "kullu/kullu.jpg", description: "A broad river valley known for orchards, temples and mountain scenery.", tripNote: "Convenient to combine with Manali in a day." },
  { name: "Spiti Valley", slug: "spiti-valley", photoKey: "spiti-valley/spiti-valley.jpg", description: "A dramatic high-altitude desert of monasteries, stark peaks and open skies.", tripNote: "Plan several days; it is too far for an intra-day trip." },
  { name: "Kinnaur", slug: "kinnaur", photoKey: "kinnaur/kinnaur.jpg", description: "Remote mountain villages, apple orchards and striking snow-capped peaks.", tripNote: "Best explored over multiple days from Shimla." },
  { name: "Chitkul", slug: "chitkul", photoKey: "chitkul/chitkul.jpg", description: "A beautiful last-village setting beside the Baspa River in Kinnaur.", tripNote: "A full day from Sangla; stay overnight for a more comfortable visit." },
  { name: "Bir Billing", slug: "bir-billing", photoKey: "bir-billing/bir-billing.jpg", description: "A laid-back mountain village famed for paragliding and monastery visits.", tripNote: "A full day works well from Dharamshala or Palampur." },
  { name: "Chamba", slug: "chamba", photoKey: "chamba/chamba-himachal-pradesh.jpg", description: "An old hill town with ornate temples, local crafts and a lovely river valley.", tripNote: "Pair with Dalhousie for a long, scenic day trip." },
];

type MoreDestinationCard = (typeof moreDestinations)[number] & {
  imageUrl?: string | null;
  missingReason?: string | null;
  fromDatabase?: boolean;
};

const services = [
  { icon: Mountain, title: "Tour Packages", description: "Discover handpicked holiday experiences." },
  { icon: Hotel, title: "Hotels & Stays", description: "Find comfortable stays for every budget." },
  { icon: Car, title: "Taxi & Transport", description: "Travel comfortably with local drivers." },
  { icon: Compass, title: "Experiences", description: "Explore adventures and local activities." },
];

export default function Home() {
  const [moreDestinationCards, setMoreDestinationCards] = useState<MoreDestinationCard[]>(moreDestinations);
  const [language, setLanguage] = useState("EN");
  const [destination, setDestination] = useState("");
  const [destinationSlug, setDestinationSlug] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelEndDate, setTravelEndDate] = useState("");
  const [adultCount, setAdultCount] = useState(2);
  const [childCount, setChildCount] = useState(0);
  const [roomCount, setRoomCount] = useState(1);
  const [hotelCategory, setHotelCategory] = useState("");
  const [startLocation, setStartLocation] = useState("");
  const [customStartLocation, setCustomStartLocation] = useState("");
  const [originSource, setOriginSource] = useState<"dropdown" | "map" | null>(null);
  const [mapOrigin, setMapOrigin] = useState<JourneyMapLocation | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [tripDays, setTripDays] = useState("3 days");
  const [exactTripDays, setExactTripDays] = useState("");
  const [plannedTripDays, setPlannedTripDays] = useState<number | null>(null);
  const [interests, setInterests] = useState("Nature and culture");
  const [pace, setPace] = useState("Balanced");
  const [travelerType, setTravelerType] = useState("Family");
  const [budget, setBudget] = useState("");
  const [tripDraft, setTripDraft] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactConsent, setContactConsent] = useState(false);
  const [isEnquirySubmitting, setIsEnquirySubmitting] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [submissionKey, setSubmissionKey] = useState<string | null>(null);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [plannerMessage, setPlannerMessage] = useState("");

  function handleTravelDateRange(start: string, end: string) {
    setTravelDate(start);
    setTravelEndDate(end);
    setTripDraft(null);
    setPlannedTripDays(null);
    setPlannerMessage("");
    if (!start || !end) return;
    const [sy, sm, sd] = start.split("-").map(Number);
    const [ey, em, ed] = end.split("-").map(Number);
    const days = Math.round((new Date(ey, em - 1, ed).getTime() - new Date(sy, sm - 1, sd).getTime()) / 86400000) + 1;
    if (days <= 15) { setTripDays(`${days} ${days === 1 ? "day" : "days"}`); setExactTripDays(""); }
    else if (days <= 20) { setTripDays("16–20 days"); setExactTripDays(String(days)); }
    else if (days <= 30) { setTripDays("21–30 days"); setExactTripDays(String(days)); }
    else { setTripDays("30+ days"); setExactTripDays(String(days)); }
  }

  useEffect(() => {
    let active = true;
    const requestedDestination = new URLSearchParams(window.location.search).get("destination");
    const prefillTimeout = requestedDestination
      ? window.setTimeout(() => {
          if (active) {
            const match = findJourneyDestination(requestedDestination);
            setDestination(match?.label ?? requestedDestination);
            setDestinationSlug(match?.value ?? "");
          }
        }, 0)
      : undefined;

    fetch("/api/destinations", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Destination data is not available.");
        return response.json() as Promise<{ destinations: Array<{ slug: string; description: string; experience: string; photoKey: string | null; imageUrl: string | null; missingReason: string | null }> }>;
      })
      .then(({ destinations: databaseDestinations }) => {
        if (!active) return;
        const bySlug = new Map(databaseDestinations.map((destination) => [destination.slug, destination]));
        setMoreDestinationCards((current) => current.map((place) => {
          const destination = bySlug.get(place.slug);
          if (!destination) return place;
          return {
            ...place,
            description: destination.description || place.description,
            tripNote: destination.experience || place.tripNote,
            photoKey: destination.photoKey ?? place.photoKey,
            imageUrl: destination.imageUrl ?? photoCredits[place.photoKey]?.imageUrl ?? place.imageUrl,
            missingReason: destination.missingReason,
            fromDatabase: true,
          };
        }));
      })
      .catch(() => {
        // Keep the bundled destination catalog available when Supabase is not configured.
      });

    return () => {
      active = false;
      if (prefillTimeout !== undefined) window.clearTimeout(prefillTimeout);
    };
  }, []);

  const hindi = language === "HI";

  function handleDestinationSelection(value: string) {
    const match = findJourneyDestination(value);
    setDestination(match?.label ?? value);
    setDestinationSlug(match?.value ?? "");
    setTripDraft(null);
    setPlannedTripDays(null);
    setPlannerMessage("");
  }

  function handleStartingLocationSelection(value: string) {
    setStartLocation(value);
    setOriginSource(value === "__other__" ? null : "dropdown");
    setMapOrigin(null);
    if (value !== "__other__") setCustomStartLocation("");
    setTripDraft(null);
    setPlannedTripDays(null);
    setPlannerMessage("");
  }

  function confirmMapOrigin(location: JourneyMapLocation) {
    setMapOrigin(location);
    setStartLocation(location.name);
    setCustomStartLocation("");
    setOriginSource("map");
    setTripDraft(null);
    setPlannedTripDays(null);
    setPlannerMessage("");
    setIsMapOpen(false);
  }

  function showTripDraft() {
    if (!destination.trim()) {
      setTripDraft(null);
      setPlannerMessage("Choose a destination to create your trip outline.");
      return;
    }

    const isDurationRange = tripDays.includes("–") || tripDays === "30+ days";
    const requestedDays = isDurationRange ? Number(exactTripDays) : Number.parseInt(tripDays, 10);
    const rangeMinimum = tripDays === "16–20 days" ? 16 : tripDays === "21–30 days" ? 21 : 31;
    const rangeMaximum = tripDays === "16–20 days" ? 20 : tripDays === "21–30 days" ? 30 : 365;
    if (!Number.isInteger(requestedDays) || requestedDays < (isDurationRange ? rangeMinimum : 1) || requestedDays > (isDurationRange ? rangeMaximum : 15)) {
      setTripDraft(null);
      setPlannerMessage(isDurationRange
        ? `Enter an exact trip length from ${rangeMinimum} to ${rangeMaximum} days for the ${tripDays} range.`
        : "Choose a valid trip length.");
      return;
    }

    const resolvedStartLocation = startLocation === "__other__" ? customStartLocation.trim() : startLocation.trim();
    if (startLocation === "__other__" && !resolvedStartLocation) {
      setTripDraft(null);
      setPlannerMessage("Enter your starting city or town, or choose a suggested location.");
      return;
    }

    const groupId = primaryGuideIds[destinationSlug] ?? getDestinationGroupForSlug(destinationSlug)?.id;
    const guide = groupId ? regionGuides[groupId] : undefined;
    const plans = guide?.dayPlans.slice(0, requestedDays) ?? [];
    const planText = plans.length
      ? plans.map((day, index) => `Day ${index + 1} · Base: ${day.base}\n${day.route.join(" → ")}\n${day.total}${day.note ? `\nNote: ${day.note}` : ""}`).join("\n\n")
      : "A regional day-by-day outline is not available for this destination yet. The selected destination and trip details are ready to share as an enquiry.";
    const coverageNote = plans.length > 0 && plans.length < requestedDays
      ? `\n\nThe regional guide currently has ${plans.length} route outline${plans.length === 1 ? "" : "s"}. Plan remaining days around arrival, rest or additional locally verified stops.`
      : "";
    setCopiedDraft(false);
    setEnquirySubmitted(false);
    setEnquiryMessage("");
    setSubmissionKey(null);
    setPlannedTripDays(requestedDays);
    setPlannerMessage("");
    const originDetails = mapOrigin && originSource === "map"
      ? ` · ${mapOrigin.latitude.toFixed(5)}, ${mapOrigin.longitude.toFixed(5)}${mapOrigin.address ? ` · ${mapOrigin.address}` : ""}`
      : "";
    const dateLabel = (value: string) => {
      if (!value) return "Flexible";
      const [year, month, day] = value.split("-").map(Number);
      return new Intl.DateTimeFormat("en", { weekday: "short", day: "2-digit", month: "short" }).format(new Date(year, month - 1, day));
    };
    const totalTravelers = adultCount + childCount;
    setTripDraft(`Trip enquiry draft\nDestination: ${destination}${destinationSlug ? `\nDestination ID: ${destinationSlug}` : "\nDestination ID: Custom request"}\nStarting from: ${resolvedStartLocation || "Not specified"}${originDetails} (origin travel and service availability are not confirmed by this guide)\nDate: ${travelDate ? `${dateLabel(travelDate)}${travelEndDate ? ` – ${dateLabel(travelEndDate)}` : ""}` : "Flexible"} · Duration: ${tripDays}${isDurationRange ? ` · Exact duration: ${requestedDays} days` : ""}\nTravellers: ${adultCount} adults, ${childCount} children (${totalTravelers} total) · Type: ${travelerType}\nRooms: ${roomCount}${hotelCategory ? ` · Stay preference: ${hotelCategory}` : ""}\nInterests: ${interests} · Pace: ${pace}${budget ? ` · Budget preference: ${budget}` : ""}\n\nSuggested regional outline:\n${planText}${coverageNote}\n\nThis outline is a planning suggestion, not a live route check or confirmed booking. Verify current road, weather and seasonal access before travel.`);
  }

  async function copyTripDraft() {
    if (!tripDraft) return;
    await navigator.clipboard.writeText(tripDraft);
    setCopiedDraft(true);
  }

  async function submitEnquiry() {
    if (!tripDraft || isEnquirySubmitting || enquirySubmitted) return;
    if (!destination.trim() || plannedTripDays === null || !contactName.trim() || !contactEmail.trim() || !contactConsent) {
      setEnquiryMessage("Please enter your destination, name and email, and agree to the enquiry notice.");
      return;
    }

    const requestKey = submissionKey ?? crypto.randomUUID();
    if (!submissionKey) setSubmissionKey(requestKey);
    setIsEnquirySubmitting(true);
    setEnquiryMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: requestKey,
          contactName,
          contactEmail,
          contactPhone,
          requestedDestination: destination,
          travelDate,
          travellerCount: totalTravelerLabel(adultCount + childCount),
          startLocation: startLocation === "__other__" ? customStartLocation.trim() : startLocation,
          startLocationAddress: originSource === "map" ? mapOrigin?.address ?? null : null,
          startLocationLatitude: originSource === "map" ? mapOrigin?.latitude ?? null : null,
          startLocationLongitude: originSource === "map" ? mapOrigin?.longitude ?? null : null,
          startLocationSource: originSource,
          tripDays: plannedTripDays,
          travellerType: travelerType,
          interests,
          travelPace: pace,
          budgetPreference: budget,
          itineraryDraft: tripDraft,
          consent: contactConsent,
          companyWebsite,
        }),
      });
      const result = await response.json() as { success?: boolean; emailStatus?: string; error?: string };

      if (!response.ok || !result.success) {
        setEnquiryMessage(result.error ?? "We could not save your enquiry. Please try again.");
        return;
      }

      setEnquirySubmitted(true);
      setEnquiryMessage(result.emailStatus === "sent"
        ? "Your enquiry is saved and email confirmations have been sent. No booking has been confirmed."
        : result.emailStatus === "not_configured"
          ? "Your enquiry is saved. Email notifications are not configured yet."
          : "Your enquiry is saved, but one or more email notifications could not be sent.");
    } catch {
      setEnquiryMessage("We could not reach the enquiry service. Please try again shortly.");
    } finally {
      setIsEnquirySubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-ivory text-ink">
      <SiteHeader isHome language={language} onLanguageChange={() => setLanguage(hindi ? "EN" : "HI")} />

      <section className="relative flex min-h-[690px] items-start overflow-hidden bg-ink pt-28 md:min-h-[720px]">
        <HeroBackgroundSlideshow regionCode="himachal-pradesh" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-2 lg:px-8">
          <div className="max-w-3xl text-white">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
              <Sparkles size={15} /> {hindi ? "हिमालय की आत्मा की खोज करें" : "Thoughtfully planned journeys"}
            </div>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight [text-shadow:0_2px_20px_rgb(4_22_30_/_30%)] sm:text-5xl md:text-6xl">
              {hindi ? "हिमालय की आत्मा की खोज करें" : "Discover the Soul of the"}
              <span className="block font-serif text-gold italic">{hindi ? "हिमालय" : "Himalayas"}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/95 [text-shadow:0_1px_10px_rgb(4_22_30_/_35%)] md:text-lg">
              {hindi
                ? "हिमाचल प्रदेश में सोच-समझकर बनाई गई यात्राएँ।"
                : "Thoughtfully planned journeys through Himachal Pradesh."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#destinations" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink shadow-lg transition hover:-translate-y-0.5 hover:bg-sage-pale">
                <MapPin size={17} /> {hindi ? "गंतव्य देखें" : "Explore Destinations"}
              </a>
              <a href="#search" className="button-primary border border-gold shadow-lg">
                <CalendarDays size={17} /> {hindi ? "अपनी यात्रा की योजना बनाएं" : "Plan Your Journey"} <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="search" className="relative z-10 mx-auto -mt-56 max-w-7xl px-4 sm:-mt-64 sm:px-5 lg:-mt-72">
        <div className="rounded-[1.65rem] border border-white/75 bg-white/85 p-4 shadow-[0_22px_70px_rgb(9_34_42_/_25%)] backdrop-blur-xl sm:p-5 lg:p-6">
          <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-forest"><Compass size={23} strokeWidth={1.8} /></span>
            <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{hindi ? "अपनी यात्रा की योजना बनाएं" : "Plan Your Journey"}</h2>
            <span className="hidden h-7 w-px bg-slate-300 sm:block" />
            <p className="text-sm text-slate-600">Create your perfect Himalayan trip in minutes</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3 xl:grid-cols-6">
            <div className="relative min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <label htmlFor="journey-destination" className="flex items-center gap-2 text-xs font-bold text-slate-500"><MapPin size={15} /> DESTINATION <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide text-forest">Required</span></label>
              <JourneySearchSelect
                id="journey-destination"
                label="Destination"
                value={destinationSlug || destination}
                options={journeyDestinationOptions}
                placeholder="Where do you want to go?"
                onChange={handleDestinationSelection}
              />
            </div>
            <div className="relative min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><CalendarDays size={14} /> TRAVEL DATE <span className="text-rose-600">*</span></span>
              <JourneyDateRangePicker startDate={travelDate} endDate={travelEndDate} onChange={handleTravelDateRange} />
            </div>
            <div className="relative min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Users size={14} /> TRAVELLERS</span>
              <JourneyTravelerPicker adults={adultCount} children={childCount} onAdultsChange={setAdultCount} onChildrenChange={setChildCount} />
            </div>
            <div className="relative min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <div className="mb-1 flex items-center justify-between gap-2">
                <label htmlFor="journey-origin" className="flex min-w-0 items-center gap-1.5 text-[10px] font-extrabold tracking-wide text-ink"><MapPin size={14} /> STARTING POINT <span className="font-medium text-slate-400">(OPTIONAL)</span></label>
                <button
                  type="button"
                  onClick={() => setIsMapOpen(true)}
                  aria-label="Choose starting point on map"
                  title="Choose on Map"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-forest/20 bg-sage-pale text-forest transition hover:bg-sage focus-visible:outline-2 focus-visible:outline-forest"
                >
                  <MapIcon size={16} />
                </button>
              </div>
              <JourneySearchSelect
                id="journey-origin"
                label="Starting location"
                value={startLocation}
                options={startingLocationOptions}
                placeholder="Search a city or town"
                onChange={handleStartingLocationSelection}
                allowCustom
                otherOption
                emptyMessage="No suggested city found. You can use your own starting point."
              />
              {startLocation === "__other__" && (
                <input
                  aria-label="Enter another starting city or town"
                  value={customStartLocation}
                  onChange={(event) => {
                    setCustomStartLocation(event.target.value);
                    setOriginSource(event.target.value.trim() ? "dropdown" : null);
                    setMapOrigin(null);
                    setTripDraft(null);
                    setPlannedTripDays(null);
                    setPlannerMessage("");
                  }}
                  placeholder="Enter your starting city or town"
                  maxLength={120}
                  className="mt-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                />
              )}
              {isMapOpen && (
                <StartingLocationMapModal
                  knownLocations={startingLocationOptions.map((place): JourneyMapKnownLocation => ({
                    name: place.label,
                    detail: place.detail ?? "",
                    latitude: place.latitude,
                    longitude: place.longitude,
                  }))}
                  initialLocation={mapOrigin}
                  onConfirm={confirmMapOrigin}
                  onClose={() => setIsMapOpen(false)}
                />
              )}
              {mapOrigin && <p className="mt-2 break-words text-[11px] leading-4 text-slate-500">Map pin: {mapOrigin.latitude.toFixed(5)}, {mapOrigin.longitude.toFixed(5)}{mapOrigin.address ? ` · ${mapOrigin.address}` : ""}</p>}
            </div>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Hotel size={14} /> ROOMS</span>
              <span className="relative mt-2 block"><select value={roomCount} onChange={(event) => { setRoomCount(Number(event.target.value)); setTripDraft(null); }} className="w-full appearance-none bg-transparent pr-7 text-sm font-semibold text-ink-soft outline-none focus-visible:ring-2 focus-visible:ring-forest/40">{Array.from({ length: 6 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1} {index === 0 ? "Room" : "Rooms"}</option>)}</select><ChevronDown size={15} aria-hidden="true" className="pointer-events-none absolute right-0 top-0.5 text-slate-500" /></span>
            </label>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Hotel size={14} /> HOTEL CATEGORY</span>
              <span className="relative mt-2 block"><select value={hotelCategory} onChange={(event) => { setHotelCategory(event.target.value); setTripDraft(null); }} className="w-full appearance-none bg-transparent pr-7 text-sm font-semibold text-ink-soft outline-none focus-visible:ring-2 focus-visible:ring-forest/40"><option value="">Choose category</option><option>Homestay / Guesthouse</option><option>Budget</option><option>Standard</option><option>Premium</option><option>Luxury</option></select><ChevronDown size={15} aria-hidden="true" className="pointer-events-none absolute right-0 top-0.5 text-slate-500" /></span>
            </label>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3 xl:grid-cols-6">
            <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <label htmlFor="journey-trip-length" className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><CalendarDays size={14} /> TRIP DURATION <span className="text-rose-600">*</span></label>
              <select
                id="journey-trip-length"
                value={tripDays}
                onChange={(event) => {
                  setTripDays(event.target.value);
                  setExactTripDays("");
                  setTripDraft(null);
                  setPlannedTripDays(null);
                  setPlannerMessage("");
                }}
                className="mt-1.5 w-full rounded-md bg-transparent text-sm font-semibold text-ink-soft outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
              >
                {tripDurationOptions.map((duration) => {
                  const exactDays = duration.match(/^(\d+) days$/)?.[1];
                  const optionLabel = exactDays
                    ? exactDays === "1" ? "1 Day (Day Trip)" : exactDays + " Days (" + (Number(exactDays) - 1) + " Nights)"
                    : duration;
                  return <option key={duration} value={duration}>{optionLabel}</option>;
                })}
              </select>
              {(tripDays.includes("–") || tripDays === "30+ days") && (
                <div className="mt-3">
                  <label htmlFor="exact-trip-days" className="block text-[11px] font-bold text-slate-500">
                    Enter exact days {tripDays === "16–20 days" ? "(16–20)" : tripDays === "21–30 days" ? "(21–30)" : "(31 or more)"}
                  </label>
                  <input
                    id="exact-trip-days"
                    type="number"
                    min={tripDays === "16–20 days" ? 16 : tripDays === "21–30 days" ? 21 : 31}
                    max={tripDays === "16–20 days" ? 20 : tripDays === "21–30 days" ? 30 : 365}
                    step={1}
                    inputMode="numeric"
                    value={exactTripDays}
                    required
                    onChange={(event) => {
                      setExactTripDays(event.target.value);
                      setTripDraft(null);
                      setPlannedTripDays(null);
                      setPlannerMessage("");
                    }}
                    placeholder="e.g. 18"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                  />
                  <p className="mt-1 text-[11px] leading-4 text-slate-400">We need an exact number to prepare your outline and enquiry.</p>
                </div>
              )}
            </div>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Leaf size={14} /> INTERESTS</span>
              <select value={interests} onChange={(e) => setInterests(e.target.value)} className="mt-1.5 w-full bg-transparent text-sm font-semibold text-ink-soft outline-none"><option>Nature and culture</option><option>Trekking and outdoors</option><option>Heritage and temples</option><option>Food and local life</option></select>
            </label>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Gauge size={14} /> TRAVEL PACE</span>
              <select value={pace} onChange={(e) => setPace(e.target.value)} className="mt-1.5 w-full bg-transparent text-sm font-semibold text-ink-soft outline-none"><option>Relaxed</option><option>Balanced</option><option>Fast</option></select>
            </label>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Users size={14} /> TRAVELLER TYPE</span>
              <select value={travelerType} onChange={(e) => setTravelerType(e.target.value)} className="mt-1.5 w-full bg-transparent text-sm font-semibold text-ink-soft outline-none"><option>Family</option><option>Friends</option><option>Couple</option><option>Solo</option></select>
            </label>
            <label className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm transition-colors hover:border-forest/35 focus-within:border-forest/55 focus-within:ring-2 focus-within:ring-forest/10">
              <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-wide text-ink"><Wallet size={14} /> BUDGET <span className="font-medium text-slate-400">(PER PERSON)</span></span>
              <select value={budget} onChange={(e) => setBudget(e.target.value)} className="mt-1.5 w-full bg-transparent text-sm font-semibold text-ink-soft outline-none">
                <option value="">Select budget range</option>
                <option>Under ₹10,000</option>
                <option>₹10,000–₹20,000</option>
                <option>₹20,000–₹40,000</option>
                <option>₹40,000+</option>
              </select>
            </label>
            <button type="button" onClick={showTripDraft} className="button-primary min-h-12 w-full text-sm shadow-md">
              <Sparkles size={16} className="text-gold" /> Build My Journey <ArrowRight size={16} />
            </button>
          </div>
          {plannerMessage && <p role="status" aria-live="polite" className="mt-4 rounded-lg bg-[#fff8e8] px-3 py-2 text-sm text-[#805b13]">{plannerMessage}</p>}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-200/70 pt-4 text-xs font-semibold text-forest sm:mt-5 sm:gap-x-7">
            <span className="inline-flex items-center gap-2"><Mountain size={18} className="text-forest" /> Local experiences</span>
            <span className="hidden h-5 w-px bg-slate-300 sm:block" />
            <span className="inline-flex items-center gap-2"><CalendarDays size={17} className="text-forest" /> Flexible itineraries</span>
            <span className="hidden h-5 w-px bg-slate-300 sm:block" />
            <span className="inline-flex items-center gap-2"><Award size={18} className="text-forest" /> Himachal specialists</span>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-500">Create a suggested outline to share as an enquiry. This is not a confirmed booking or a guarantee of taxi or transport availability.</p>
          {tripDraft && (
            <div className="soft-popover mt-6 rounded-2xl border border-slate-200 bg-ivory p-5 sm:p-6" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-extrabold text-ink">Your trip outline</h3>
                <button type="button" onClick={copyTripDraft} className="inline-flex items-center gap-2 rounded-lg border border-forest/25 bg-white px-3 py-2 text-sm font-bold text-forest hover:bg-sage">
                  <Copy size={15} /> {copiedDraft ? "Copied" : "Copy enquiry draft"}
                </button>
              </div>
              <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-6 text-slate-600">{tripDraft}</pre>
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h4 className="font-extrabold text-ink">Send this as a travel enquiry</h4>
                <p className="mt-1 text-sm leading-6 text-slate-500">We’ll use your contact details to respond to this trip request.</p>
                <div className="mt-5" aria-label="Enquiry progress">
                  <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-semibold">
                    <span className="text-forest">1. Trip outline ready</span>
                    <span className={enquirySubmitted ? "text-forest" : "text-ink-soft"}>{enquirySubmitted ? "2. Enquiry sent" : "2. Your contact details"}</span>
                  </div>
                  <div role="progressbar" aria-label="Enquiry progress" aria-valuemin={1} aria-valuemax={2} aria-valuenow={enquirySubmitted ? 2 : 1} className="h-1.5 overflow-hidden rounded-full bg-sage">
                    <div className={`h-full rounded-full bg-forest transition-[width] duration-300 ${enquirySubmitted ? "w-full" : "w-1/2"}`} />
                  </div>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="rounded-xl border border-slate-200 bg-white p-3">
                    <span className="text-xs font-bold text-slate-500">YOUR NAME *</span>
                    <input value={contactName} onChange={(event) => setContactName(event.target.value)} autoComplete="name" maxLength={120} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" required />
                  </label>
                  <label className="rounded-xl border border-slate-200 bg-white p-3">
                    <span className="text-xs font-bold text-slate-500">EMAIL *</span>
                    <input type="email" value={contactEmail} onChange={(event) => setContactEmail(event.target.value)} autoComplete="email" maxLength={254} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" required />
                  </label>
                  <label className="rounded-xl border border-slate-200 bg-white p-3">
                    <span className="text-xs font-bold text-slate-500">PHONE (OPTIONAL)</span>
                    <input type="tel" value={contactPhone} onChange={(event) => setContactPhone(event.target.value)} autoComplete="tel" maxLength={32} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" />
                  </label>
                </div>
                <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-slate-600">
                  <input type="checkbox" checked={contactConsent} onChange={(event) => setContactConsent(event.target.checked)} className="mt-1 accent-forest" required />
                  <span>I agree that my contact details and trip request may be used to respond to this enquiry.</span>
                </label>
                <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                  <label htmlFor="company-website">Leave this field empty</label>
                  <input id="company-website" name="companyWebsite" tabIndex={-1} autoComplete="off" value={companyWebsite} onChange={(event) => setCompanyWebsite(event.target.value)} />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <button type="button" onClick={submitEnquiry} disabled={isEnquirySubmitting || enquirySubmitted} className="button-primary min-h-12 text-sm">
                    <Send size={16} /> {isEnquirySubmitting ? "Sending…" : enquirySubmitted ? "Enquiry sent" : "Send enquiry"}
                  </button>
                  {enquiryMessage && <p role="status" aria-live="polite" className={`text-sm leading-6 ${enquirySubmitted ? "text-forest" : "text-slate-600"}`}>{enquiryMessage}</p>}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-forest">Explore Himachal</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Popular Destinations</h2>
            <p className="mt-3 text-slate-500">Find the place that makes your next journey unforgettable.</p>
          </div>
          <a href="#contact" className="font-bold text-forest">View all destinations <ArrowRight className="ml-1 inline" size={17} /></a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <article key={place.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/destinations/${place.slug}`} aria-label={`Explore ${place.name} destination guide`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
                <div className="relative h-56 overflow-hidden">
                  <Image src={`https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=700&q=80`} alt={place.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest">{place.tag}</span>
                </div>
              </Link>
              <PhotoCreditsDisclosure destinationName={place.name} imageAvailable className="px-4 py-1" />
              <Link href={`/destinations/${place.slug}`} aria-label={`View ${place.name} destination details`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
                <div className="p-5">
                  <h3 className="text-xl font-extrabold text-ink">{place.name}</h3>
                  <p className="mt-2 flex items-center gap-1 text-sm text-slate-500"><MapPin size={14} /> {place.region}</p>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{place.description}</p>
                  <p className="mt-3 rounded-lg bg-sage-pale px-3 py-2 text-xs leading-5 text-forest"><span className="font-bold">Nearby:</span> {place.dayTrip}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest">Explore destination <ArrowRight size={16} /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-slate-200 pt-14">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-forest">More mountain escapes</p>
            <h3 className="mt-3 text-2xl font-black text-ink md:text-3xl">Explore More Destinations in Himachal Pradesh</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">From easy valley outings to longer high-mountain journeys, find a route that fits your trip.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moreDestinationCards.map((place) => {
              const photo = photoCredits[place.photoKey];
              const imageUrl = place.fromDatabase ? place.imageUrl : photo?.imageUrl;
              const missingReason = place.fromDatabase ? place.missingReason : photo?.missingReason;
              const displayPhoto = photo ? { ...photo, imageUrl: imageUrl ?? photo.imageUrl } : undefined;

              return (
              <article key={place.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <Link href={`/destinations/${place.slug}`} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">
                <div className="relative h-44 overflow-hidden">
                  {imageUrl ? (
                    <Image src={imageUrl} alt={`${place.name}, Himachal Pradesh`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
                  ) : (
                    <div className="flex h-full items-center justify-center px-6 text-center text-sm font-semibold text-forest" role="img" aria-label={`Photograph needed: ${place.name}`}>
                      {missingReason ?? `A verified photograph for ${place.name} is still needed.`}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                  <h4 className="absolute bottom-4 left-4 text-xl font-extrabold text-white drop-shadow">{place.name}</h4>
                </div>
                <div className="p-4">
                  <p className="min-h-12 text-sm leading-6 text-slate-600">{place.description}</p>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500"><span className="font-bold text-forest">Trip idea:</span> {place.tripNote}</p>
                </div>
              </Link>
              <PhotoCreditsDisclosure photo={displayPhoto} destinationName={place.name} imageAvailable={Boolean(imageUrl)} className="px-4 pb-2" />
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-forest">Everything in one place</p>
            <h2 className="mt-3 text-3xl font-black text-ink md:text-4xl">Travel Services</h2>
            <p className="mt-3 text-slate-500">Everything you need for a comfortable journey.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-ivory p-7 transition hover:border-forest/40 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage text-forest"><Icon size={27} /></div>
                <h3 className="mt-6 text-lg font-extrabold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="relative h-[420px] overflow-hidden rounded-3xl">
          <Image src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85" alt="Mountain travel landscape" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-5 shadow-xl">
            <div className="text-2xl font-black text-forest">Your journey</div>
            <div className="text-sm text-slate-500">Our passion, your memories.</div>
          </div>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-forest">Why travel with us</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-ink">Discover more. Worry less. Travel better.</h2>
          <p className="mt-6 leading-8 text-slate-500">We are building a connected travel experience to help travellers discover destinations, explore stays, find transport and plan memorable journeys with local expertise.</p>
          <div className="mt-8 space-y-4">
            {["Personalised travel enquiries", "Local destination knowledge", "Transparent quotations", "Support from planning to journey"].map((item) => (
              <div key={item} className="flex items-center gap-3 font-semibold text-ink"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage text-forest">✓</span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-ink px-5 py-16 text-center text-white">
        <MessageCircle className="mx-auto text-gold" size={36} />
        <h2 className="mt-5 text-3xl font-black">Let&apos;s Plan Your Next Journey</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">Tell us what you are dreaming of. Our team will help you plan your travel experience.</p>
        <a href="mailto:travel@example.com" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-4 font-bold text-ink">Contact Our Team <ArrowRight size={18} /></a>
      </section>

      <SiteFooter />
    </main>
  );
}

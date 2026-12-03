
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Mountain,
  Hotel,
  Car,
  Compass,
  MessageCircle,
  ArrowRight,
  Menu,
  Globe,
  Sparkles,
} from "lucide-react";

const destinations = [
  { name: "Shimla", region: "Himachal Pradesh", image: "photo-1597074866923-dc0589150358", tag: "Hill Station", description: "Colonial charm, pine-scented walks and mountain views from the Queen of Hills.", dayTrip: "Pair with Kufri for an easy day out." },
  { name: "Manali", region: "Himachal Pradesh", image: "photo-1626621341517-bbf3d9990a23", tag: "Popular", description: "A lively mountain escape with riverside cafés, forest trails and alpine scenery.", dayTrip: "Solang Valley makes a popular day trip." },
  { name: "Dharamshala", region: "Himachal Pradesh", image: "photo-1655469795982-40b85d7faf92", tag: "Culture & Nature", description: "Find Tibetan culture, cedar forests and far-reaching views of the Dhauladhar range.", dayTrip: "McLeod Ganj is a nearby half-day visit." },
  { name: "Dalhousie", region: "Himachal Pradesh", image: "photo-1500530855697-b586d89ba3ee", tag: "Scenic Escape", description: "A peaceful hill town of old-world streets, meadows and grand Himalayan panoramas.", dayTrip: "Khajjiar is a classic day trip nearby." },
];

const moreDestinations = [
  { name: "Kasol", slug: "kasol", image: "photo-1500530855697-b586d89ba3ee", description: "Riverside cafés and pine forests in the Parvati Valley.", tripNote: "A relaxed day visit from Manali or Kullu; allow extra time for road conditions." },
  { name: "Kasauli", slug: "kasauli", image: "photo-1519681393784-d120267933ba", description: "Quiet colonial lanes, oak woods and sunset views in the lower Himalayas.", tripNote: "An easy day out from Shimla or Chandigarh." },
  { name: "Kullu", slug: "kullu", image: "photo-1470770841072-f978cf4d019e", description: "A broad river valley known for orchards, temples and mountain scenery.", tripNote: "Convenient to combine with Manali in a day." },
  { name: "Spiti Valley", slug: "spiti-valley", image: "photo-1464822759023-fed622ff2c3b", description: "A dramatic high-altitude desert of monasteries, stark peaks and open skies.", tripNote: "Plan several days; it is too far for an intra-day trip." },
  { name: "Kinnaur", slug: "kinnaur", image: "photo-1464278533981-50106e6176b1", description: "Remote mountain villages, apple orchards and striking snow-capped peaks.", tripNote: "Best explored over multiple days from Shimla." },
  { name: "Chitkul", slug: "chitkul", image: "photo-1500534623283-312aade485b7", description: "A beautiful last-village setting beside the Baspa River in Kinnaur.", tripNote: "A full day from Sangla; stay overnight for a more comfortable visit." },
  { name: "Bir Billing", slug: "bir-billing", image: "photo-1500530855697-b586d89ba3ee", description: "A laid-back mountain village famed for paragliding and monastery visits.", tripNote: "A full day works well from Dharamshala or Palampur." },
  { name: "Chamba", slug: "chamba", image: "photo-1470252649378-9c29740c9fa8", description: "An old hill town with ornate temples, local crafts and a lovely river valley.", tripNote: "Pair with Dalhousie for a long, scenic day trip." },
];

const services = [
  { icon: Mountain, title: "Tour Packages", description: "Discover handpicked holiday experiences." },
  { icon: Hotel, title: "Hotels & Stays", description: "Find comfortable stays for every budget." },
  { icon: Car, title: "Taxi & Transport", description: "Travel comfortably with local drivers." },
  { icon: Compass, title: "Experiences", description: "Explore adventures and local activities." },
];

export default function Home() {
  const [language, setLanguage] = useState("EN");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState("2 Travelers");
  const [mobileMenu, setMobileMenu] = useState(false);

  const hindi = language === "HI";

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-[#24313a]">
      <header className="relative z-20 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12304a] text-white">
              <Mountain size={25} />
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-tight text-[#12304a]">Himalayan Trails</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1f6b57]">Travel Beyond Ordinary</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <a href="#" className="text-[#1f6b57]">Home</a>
            <a href="#destinations" className="hover:text-[#1f6b57]">Destinations</a>
            <a href="#services" className="hover:text-[#1f6b57]">Services</a>
            <a href="#about" className="hover:text-[#1f6b57]">About Us</a>
            <a href="#contact" className="hover:text-[#1f6b57]">Contact</a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button onClick={() => setLanguage(hindi ? "EN" : "HI")} className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm font-semibold">
              <Globe size={16} /> {language}
            </button>
            <a href="#search" className="rounded-lg bg-[#1f6b57] px-5 py-3 text-sm font-bold text-white hover:bg-[#174f40]">Plan Your Trip</a>
          </div>

          <button className="lg:hidden" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            <Menu size={25} />
          </button>
        </div>

        {mobileMenu && (
          <nav className="flex flex-col gap-4 border-t bg-white px-6 py-5 text-sm font-semibold lg:hidden">
            <a href="#destinations" onClick={() => setMobileMenu(false)}>Destinations</a>
            <a href="#services" onClick={() => setMobileMenu(false)}>Services</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>About Us</a>
            <a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a>
            <button onClick={() => setLanguage(hindi ? "EN" : "HI")} className="text-left">Language: {language}</button>
          </nav>
        )}
      </header>

      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#12304a]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b2d]/90 via-[#102c43]/65 to-[#102c43]/10" />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-24 lg:px-8">
          <div className="max-w-3xl text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
              <Sparkles size={15} /> {hindi ? "हिमाचल प्रदेश की खोज करें" : "Discover the Himalayas"}
            </div>
            <h1 className="text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
              {hindi ? "पहाड़ बुला रहे हैं।" : "The Mountains Are Calling."}
              <span className="mt-2 block text-[#f3bd60]">
                {hindi ? "अपनी यात्रा शुरू करें।" : "Your Journey Starts Here."}
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
              {hindi
                ? "हिमाचल की खूबसूरत वादियों, शानदार होटलों और यादगार अनुभवों की खोज करें।"
                : "Discover beautiful valleys, memorable stays and extraordinary experiences across Himachal Pradesh."}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#search" className="rounded-xl bg-[#e6a23c] px-7 py-4 font-bold text-[#182b37] shadow-lg transition hover:-translate-y-1">
                {hindi ? "यात्रा खोजें" : "Explore Trips"} <ArrowRight className="ml-2 inline" size={18} />
              </a>
              <a href="#destinations" className="rounded-xl border border-white/60 px-7 py-4 font-bold text-white backdrop-blur hover:bg-white/10">
                {hindi ? "स्थान देखें" : "Discover Places"}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 right-8 hidden rounded-2xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur-md md:block">
          <div className="text-3xl font-black">365</div>
          <div className="text-xs text-white/80">Days of discovery</div>
        </div>
      </section>

      <section id="search" className="relative z-10 mx-auto -mt-12 max-w-6xl px-5">
        <div className="rounded-2xl bg-white p-5 shadow-2xl md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#12304a]">{hindi ? "अपनी यात्रा की योजना बनाएं" : "Plan Your Journey"}</h2>
              <p className="mt-1 text-sm text-slate-500">Where would you like to go?</p>
            </div>
            <span className="rounded-full bg-[#eaf3ee] px-4 py-2 text-xs font-bold text-[#1f6b57]">Himachal Pradesh</span>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            <label className="rounded-xl border p-3">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-500"><MapPin size={15} /> DESTINATION</span>
              <input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Where to?" className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" />
            </label>
            <label className="rounded-xl border p-3">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-500"><CalendarDays size={15} /> TRAVEL DATE</span>
              <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" />
            </label>
            <label className="rounded-xl border p-3">
              <span className="flex items-center gap-2 text-xs font-bold text-slate-500"><Users size={15} /> TRAVELLERS</span>
              <select value={travelers} onChange={(e) => setTravelers(e.target.value)} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none">
                <option>1 Traveler</option><option>2 Travelers</option><option>3 Travelers</option><option>4 Travelers</option><option>5+ Travelers</option>
              </select>
            </label>
            <button onClick={() => alert(`Your travel enquiry: ${destination || "Any destination"}, ${travelDate || "Flexible date"}, ${travelers}. Booking is not confirmed. Please contact our team.`)} className="flex items-center justify-center gap-2 rounded-xl bg-[#1f6b57] px-5 py-4 font-bold text-white hover:bg-[#174f40]">
              <Search size={19} /> Search Trips
            </button>
          </div>
          <p className="mt-4 text-xs text-slate-400">Search creates an enquiry only. Your booking will require confirmation from our team.</p>
        </div>
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">Explore Himachal</p>
            <h2 className="mt-3 text-3xl font-black text-[#12304a] md:text-4xl">Popular Destinations</h2>
            <p className="mt-3 text-slate-500">Find the place that makes your next journey unforgettable.</p>
          </div>
          <a href="#contact" className="font-bold text-[#1f6b57]">View all destinations <ArrowRight className="ml-1 inline" size={17} /></a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((place) => (
            <article key={place.name} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <img src={`https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=700&q=80`} alt={place.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#1f6b57]">{place.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-extrabold text-[#12304a]">{place.name}</h3>
                <p className="mt-2 flex items-center gap-1 text-sm text-slate-500"><MapPin size={14} /> {place.region}</p>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">{place.description}</p>
                <p className="mt-3 rounded-lg bg-[#f3f7f3] px-3 py-2 text-xs leading-5 text-[#1f6b57]"><span className="font-bold">Nearby:</span> {place.dayTrip}</p>
                <a href="#search" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1f6b57]">Explore destination <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 border-t border-slate-200 pt-14">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">More mountain escapes</p>
            <h3 className="mt-3 text-2xl font-black text-[#12304a] md:text-3xl">Explore More Destinations in Himachal Pradesh</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">From easy valley outings to longer high-mountain journeys, find a route that fits your trip.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {moreDestinations.map((place) => (
              <Link key={place.name} href={`/destinations/${place.slug}`} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f6b57]">
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-44 overflow-hidden">
                  <img src={`https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=700&q=80`} alt={`${place.name}, Himachal Pradesh`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b2d]/45 to-transparent" />
                  <h4 className="absolute bottom-4 left-4 text-xl font-extrabold text-white drop-shadow">{place.name}</h4>
                </div>
                <div className="p-4">
                  <p className="min-h-12 text-sm leading-6 text-slate-600">{place.description}</p>
                  <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-5 text-slate-500"><span className="font-bold text-[#1f6b57]">Trip idea:</span> {place.tripNote}</p>
                </div>
              </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">Everything in one place</p>
            <h2 className="mt-3 text-3xl font-black text-[#12304a] md:text-4xl">Travel Services</h2>
            <p className="mt-3 text-slate-500">Everything you need for a comfortable journey.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-[#f7f8f5] p-7 transition hover:border-[#1f6b57]/40 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f0e9] text-[#1f6b57]"><Icon size={27} /></div>
                <h3 className="mt-6 text-lg font-extrabold text-[#12304a]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1100&q=85" alt="Mountain travel landscape" className="h-[420px] w-full object-cover" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-5 shadow-xl">
            <div className="text-2xl font-black text-[#1f6b57]">Your journey</div>
            <div className="text-sm text-slate-500">Our passion, your memories.</div>
          </div>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#1f6b57]">Why travel with us</p>
          <h2 className="mt-4 text-4xl font-black leading-tight text-[#12304a]">Discover more. Worry less. Travel better.</h2>
          <p className="mt-6 leading-8 text-slate-500">We are building a connected travel experience to help travellers discover destinations, explore stays, find transport and plan memorable journeys with local expertise.</p>
          <div className="mt-8 space-y-4">
            {["Personalised travel enquiries", "Local destination knowledge", "Transparent quotations", "Support from planning to journey"].map((item) => (
              <div key={item} className="flex items-center gap-3 font-semibold text-[#12304a]"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e6f0e9] text-[#1f6b57]">✓</span>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#12304a] px-5 py-16 text-center text-white">
        <MessageCircle className="mx-auto text-[#e6a23c]" size={36} />
        <h2 className="mt-5 text-3xl font-black">Let&apos;s Plan Your Next Journey</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">Tell us what you are dreaming of. Our team will help you plan your travel experience.</p>
        <a href="mailto:travel@example.com" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#e6a23c] px-7 py-4 font-bold text-[#12304a]">Contact Our Team <ArrowRight size={18} /></a>
      </section>

      <footer className="bg-[#091d2c] px-5 py-8 text-center text-sm text-white/60">
        © 2026 Himalayan Trails. Travel Beyond Ordinary.
      </footer>
    </main>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Globe, Menu, Mountain, Search, Trees, UserRound, X } from "lucide-react";

const destinationLinks = [
  ["Shimla", "shimla"], ["Manali", "manali"], ["Dharamshala", "dharamshala"],
  ["Kasol", "kasol"], ["Spiti Valley", "spiti-valley"], ["Bir Billing", "bir-billing"],
] as const;

export function SiteHeader({ isHome = false, language = "EN", onLanguageChange }: { isHome?: boolean; language?: string; onLanguageChange?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = isHome ? "" : "/";
  const headerClass = isHome
    ? "absolute inset-x-0 top-0 z-30 border-b border-white/15 bg-forest-night/75 text-white shadow-sm backdrop-blur-md"
    : "relative z-30 border-b border-slate-200/80 bg-white text-ink shadow-sm";
  const linkClass = isHome ? "text-white/90 hover:text-gold" : "text-ink-soft hover:text-forest";

  return <header className={headerClass}>
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
      <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label="GlobalTravelPlatform home">
        <span className={`relative flex h-10 w-12 shrink-0 items-end justify-center ${isHome ? "text-white" : "text-ink"}`}><Mountain className="absolute inset-x-0 top-0 mx-auto" size={34} strokeWidth={1.8} /><Trees className="relative mb-0.5 text-sage-strong" size={25} strokeWidth={2.5} /></span>
        <span className="whitespace-nowrap text-base font-extrabold tracking-tight sm:text-lg">GlobalTravelPlatform</span>
      </Link>

      <nav aria-label="Main navigation" className="hidden min-w-0 items-center gap-4 text-[13px] font-semibold lg:flex xl:gap-6">
        <div className="group relative py-2">
          <Link href={`${path}#destinations`} className={`inline-flex items-center gap-1 transition-colors ${linkClass}`}>Destinations <ChevronDown size={13} /></Link>
          <div className="soft-popover invisible absolute left-0 top-full z-50 w-56 translate-y-1 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            {destinationLinks.map(([label, slug]) => <Link key={slug} href={`/destinations/${slug}`} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:bg-sage hover:text-forest focus-visible:outline-2 focus-visible:outline-forest">{label}</Link>)}
            <Link href={`${path}#destinations`} className="mt-1 flex items-center justify-between border-t border-slate-100 px-3 py-2.5 text-xs font-bold text-forest">Explore all <ArrowRight size={14}/></Link>
          </div>
        </div>
        <Link href={`${path}#services`} className={`whitespace-nowrap transition-colors ${linkClass}`}>Experiences</Link>
        <Link href={`${path}#search`} className={`whitespace-nowrap transition-colors ${linkClass}`}>Plan Your Trip</Link>
        <Link href={`${path}#about`} className={`whitespace-nowrap transition-colors ${linkClass}`}>About</Link>
      </nav>

      <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
        <Link href={`${path}#search`} aria-label="Search trips" className={`rounded-full p-2 transition-colors hover:bg-black/5 ${linkClass}`}><Search size={18} /></Link>
        <Link href={`${path}#contact`} aria-label="Contact our travel team" className={`rounded-full p-2 transition-colors hover:bg-black/5 ${linkClass}`}><UserRound size={18} /></Link>
        {onLanguageChange ? <button type="button" onClick={onLanguageChange} className={`inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors hover:bg-black/5 ${linkClass}`}><Globe size={14}/>{language}</button> : <span aria-label="Language: English" className={`inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold ${linkClass}`}><Globe size={14}/>EN</span>}
        <Link href={`${path}#search`} className="button-primary whitespace-nowrap text-xs xl:px-5">Start Planning <ArrowRight size={14}/></Link>
      </div>

      <button type="button" className={`rounded-xl p-2 transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden ${isHome ? "text-white" : "text-ink"}`} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
        {menuOpen ? <X size={23}/> : <Menu size={23}/>}
      </button>
    </div>

    {menuOpen && <nav aria-label="Mobile navigation" className={`soft-popover flex flex-col gap-1 border-t px-5 py-3 text-sm font-semibold shadow-xl lg:hidden ${isHome ? "border-white/15 bg-forest-night/95 text-white backdrop-blur-lg" : "border-slate-200 bg-white text-ink"}`}>
      <Link className="rounded-xl px-3 py-3 transition-colors hover:bg-black/5" href={`${path}#destinations`} onClick={() => setMenuOpen(false)}>Destinations</Link>
      <Link className="rounded-xl px-3 py-3 transition-colors hover:bg-black/5" href={`${path}#services`} onClick={() => setMenuOpen(false)}>Experiences</Link>
      <Link className="rounded-xl px-3 py-3 transition-colors hover:bg-black/5" href={`${path}#search`} onClick={() => setMenuOpen(false)}>Plan Your Trip</Link>
      <Link className="rounded-xl px-3 py-3 transition-colors hover:bg-black/5" href={`${path}#about`} onClick={() => setMenuOpen(false)}>About</Link>
      <Link className="rounded-xl px-3 py-3 transition-colors hover:bg-black/5" href={`${path}#contact`} onClick={() => setMenuOpen(false)}>Contact</Link>
      {onLanguageChange && <button type="button" onClick={onLanguageChange} className="flex items-center gap-2 rounded-xl px-3 py-3 text-left transition-colors hover:bg-black/5"><Globe size={15}/> Language: {language}</button>}
      <Link href={`${path}#search`} onClick={() => setMenuOpen(false)} className="button-primary mt-1 w-full">Start planning <ArrowRight size={15}/></Link>
    </nav>}
  </header>;
}

export function SiteFooter() {
  return <footer className="bg-ink px-5 py-10 text-white sm:py-12">
    <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
      <div>
        <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight"><span className="relative flex h-9 w-10 items-end justify-center"><Mountain className="absolute inset-x-0 top-0 mx-auto" size={30}/><Trees className="relative mb-0.5 text-sage-strong" size={22}/></span>GlobalTravelPlatform</Link>
        <p className="mt-3 max-w-sm text-sm leading-6 text-white/65">Thoughtfully planned journeys through Himachal Pradesh.</p>
      </div>
      <div><h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Explore</h2><ul className="mt-3 space-y-2 text-sm text-white/75"><li><Link className="transition-colors hover:text-white" href="/#destinations">Destinations</Link></li><li><Link className="transition-colors hover:text-white" href="/#services">Experiences</Link></li><li><Link className="transition-colors hover:text-white" href="/#about">About us</Link></li></ul></div>
      <div><h2 className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Plan</h2><ul className="mt-3 space-y-2 text-sm text-white/75"><li><Link className="transition-colors hover:text-white" href="/#search">Plan your trip</Link></li><li><Link className="transition-colors hover:text-white" href="/#contact">Contact our team</Link></li></ul></div>
    </div>
    <div className="mx-auto mt-8 max-w-7xl border-t border-white/15 pt-5 text-xs text-white/55 sm:mt-10 lg:px-8">© 2026 GlobalTravelPlatform. Travel Beyond Ordinary.</div>
  </footer>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = { startDate: string; endDate: string; onChange: (start: string, end: string) => void };
const monthLabel = (date: Date) => new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const fromIso = (value: string) => { const [y, m, d] = value.split("-").map(Number); return new Date(y, m - 1, d); };
const shortDate = (value: string) => value ? new Intl.DateTimeFormat("en", { weekday: "short", day: "2-digit", month: "short" }).format(fromIso(value)) : "Select date";

function Month({ date, startDate, endDate, onPick }: { date: Date; startDate: string; endDate: string; onPick: (value: string) => void }) {
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const count = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: count }, (_, i) => new Date(date.getFullYear(), date.getMonth(), i + 1))];
  return <div className="min-w-0 flex-1"><h3 className="mb-3 text-center text-sm font-bold text-ink">{monthLabel(date)}</h3><div className="grid grid-cols-7 gap-1 text-center">{["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => <span key={day} className="py-1 text-[10px] font-bold text-slate-400">{day}</span>)}{cells.map((day, i) => {
    if (!day) return <span key={`blank-${i}`} />;
    const value = iso(day); const selected = value === startDate || value === endDate; const between = startDate && endDate && value > startDate && value < endDate;
    return <button key={value} type="button" onClick={() => onPick(value)} aria-label={shortDate(value)} aria-pressed={selected} className={`h-9 rounded-lg text-xs font-semibold focus-visible:outline-2 focus-visible:outline-forest ${selected ? "bg-forest text-white" : between ? "bg-sage text-forest" : "text-slate-700 hover:bg-slate-100"}`}>{day.getDate()}</button>;
  })}</div></div>;
}

export function JourneyDateRangePicker({ startDate, endDate, onChange }: Props) {
  const [open, setOpen] = useState(false); const [month, setMonth] = useState(() => { const d = startDate ? fromIso(startDate) : new Date(); d.setDate(1); return d; }); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!open) return; const outside = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); }; const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; document.addEventListener("mousedown", outside); document.addEventListener("keydown", key); return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", key); }; }, [open]);
  function pick(value: string) { if (!startDate || endDate || value < startDate) onChange(value, ""); else onChange(startDate, value); }
  const nights = startDate && endDate ? Math.round((fromIso(endDate).getTime() - fromIso(startDate).getTime()) / 86400000) : 0;
  return <div ref={ref} className="relative"><button type="button" onClick={() => setOpen(!open)} aria-haspopup="dialog" aria-expanded={open} className="mt-2 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-xl bg-sage-pale px-3 py-2.5 text-left transition hover:bg-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">Start</span><span className="block truncate text-xs font-bold text-ink-soft">{startDate ? shortDate(startDate) : "Add date"}</span></span><span className="h-px w-4 bg-slate-300"/><span className="min-w-0 text-right"><span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">End</span><span className="block truncate text-xs font-bold text-ink-soft">{endDate ? shortDate(endDate) : "Add date"}</span></span><span className="sr-only">Choose travel dates</span></button>
    {open && <div role="dialog" aria-label="Choose travel dates" className="soft-popover absolute left-0 top-full z-50 mt-3 max-h-[80vh] w-[min(calc(100vw-2rem),620px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_18px_50px_rgb(15_35_25_/_18%)] sm:p-5"><div className="mb-3 flex items-center justify-between"><button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} aria-label="Previous month" className="rounded-lg p-2 text-forest transition hover:bg-sage focus-visible:outline-2 focus-visible:outline-forest"><ChevronLeft size={18}/></button><span className="rounded-full bg-sage-pale px-3 py-1.5 text-xs font-semibold text-slate-600">Choose start and end dates</span><button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} aria-label="Next month" className="rounded-lg p-2 text-forest transition hover:bg-sage focus-visible:outline-2 focus-visible:outline-forest"><ChevronRight size={18}/></button></div><div className="grid gap-5 sm:grid-cols-2"><Month date={month} startDate={startDate} endDate={endDate} onPick={pick}/><Month date={new Date(month.getFullYear(), month.getMonth() + 1, 1)} startDate={startDate} endDate={endDate} onPick={pick}/></div><div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3"><p className="text-xs font-medium text-slate-600">{startDate ? `${shortDate(startDate)}${endDate ? ` – ${shortDate(endDate)} · ${nights} ${nights === 1 ? "night" : "nights"}` : " – choose end date"}` : "Select your first day"}</p><button type="button" onClick={() => setOpen(false)} disabled={!startDate || !endDate} className="button-primary disabled:opacity-40">Done</button></div></div>}
  </div>;
}

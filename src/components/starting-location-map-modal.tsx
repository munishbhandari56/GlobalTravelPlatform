"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Map as LeafletMap, Marker } from "leaflet";
import { Crosshair, LoaderCircle, MapPin, Minus, Plus, Search, X } from "lucide-react";

export type JourneyMapLocation = {
  name: string;
  address?: string;
  latitude: number;
  longitude: number;
  source: "map";
};

export type JourneyMapKnownLocation = {
  name: string;
  detail: string;
  latitude: number;
  longitude: number;
};

type PlaceResult = {
  name: string;
  address?: string;
  latitude: number;
  longitude: number;
};

type StartingLocationMapModalProps = {
  knownLocations: JourneyMapKnownLocation[];
  initialLocation: JourneyMapLocation | null;
  onConfirm: (location: JourneyMapLocation) => void;
  onClose: () => void;
};

const DEFAULT_CENTER: [number, number] = [31.1, 77.17];

function formatCoordinates(latitude: number, longitude: number) {
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

async function lookupAddress(latitude: number, longitude: number) {
  try {
    const response = await fetch(`/api/map/locations?latitude=${latitude}&longitude=${longitude}`, { cache: "no-store" });
    if (!response.ok) return undefined;
    const data = await response.json() as { result?: { name?: string; address?: string } };
    return data.result;
  } catch {
    return undefined;
  }
}

export function StartingLocationMapModal({ knownLocations, initialLocation, onConfirm, onClose }: StartingLocationMapModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mapElementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const initialSelection: PlaceResult = {
    name: initialLocation?.name ?? "Map location",
    address: initialLocation?.address,
    latitude: initialLocation?.latitude ?? DEFAULT_CENTER[0],
    longitude: initialLocation?.longitude ?? DEFAULT_CENTER[1],
  };
  const selectedRef = useRef<PlaceResult>(initialSelection);
  const [selected, setSelected] = useState<PlaceResult>(initialSelection);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [isResolvingAddress, setIsResolvingAddress] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [mapError, setMapError] = useState("");
  const [tilesUnavailable, setTilesUnavailable] = useState(false);

  function updateSelection(next: PlaceResult, resolveAddress = false) {
    selectedRef.current = next;
    setSelected(next);
    setStatusMessage("");
    markerRef.current?.setLatLng([next.latitude, next.longitude]);
    mapRef.current?.panTo([next.latitude, next.longitude]);
    if (resolveAddress) {
      setIsResolvingAddress(true);
      void lookupAddress(next.latitude, next.longitude).then((place) => {
        if (!place) return;
        const current = selectedRef.current;
        if (current.latitude === next.latitude && current.longitude === next.longitude) {
          const resolved = { ...current, name: place.name || current.name, address: place.address };
          selectedRef.current = resolved;
          setSelected(resolved);
        }
      }).finally(() => setIsResolvingAddress(false));
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    let isActive = true;
    let initializedMap: LeafletMap | null = null;

    async function initializeMap() {
      if (!mapElementRef.current) return;
      try {
        const leaflet = await import("leaflet");
        if (!isActive || !mapElementRef.current) return;
        const start = selectedRef.current;
        const map = leaflet.map(mapElementRef.current, { zoomControl: false, attributionControl: true })
          .setView([start.latitude, start.longitude], initialLocation ? 11 : 7);
        const tileUrl = process.env.NEXT_PUBLIC_MAP_TILE_URL || "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
        leaflet.tileLayer(tileUrl, {
          maxZoom: 19,
          attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noreferrer\">OpenStreetMap contributors</a>",
        }).on("tileerror", () => setTilesUnavailable(true)).addTo(map);
        const marker = leaflet.marker([start.latitude, start.longitude], {
          draggable: true,
          icon: leaflet.divIcon({
            className: "journey-map-marker",
            html: "<span style=\"display:block;width:24px;height:24px;border:3px solid #fff;border-radius:50% 50% 50% 0;background:#1f6b57;box-shadow:0 2px 8px rgb(15 23 42 / 35%);transform:rotate(-45deg)\"></span>",
            iconSize: [28, 36],
            iconAnchor: [14, 34],
          }),
          title: "Selected starting location. Drag to adjust.",
          keyboard: true,
        }).addTo(map);
        marker.on("dragend", () => {
          const position = marker.getLatLng();
          updateSelection({
            ...selectedRef.current,
            name: "Pinned map location",
            address: undefined,
            latitude: position.lat,
            longitude: position.lng,
          }, true);
        });
        map.on("click", (event: { latlng: { lat: number; lng: number } }) => {
          updateSelection({
            name: "Pinned map location",
            latitude: event.latlng.lat,
            longitude: event.latlng.lng,
          }, true);
        });
        initializedMap = map;
        mapRef.current = map;
        markerRef.current = marker;
        window.requestAnimationFrame(() => map.invalidateSize());
      } catch {
        if (isActive) setMapError("The interactive map could not be loaded. You can still search for a place or cancel.");
      }
    }

    void initializeMap();
    return () => {
      isActive = false;
      initializedMap?.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [initialLocation]);

  async function searchPlaces(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const searchText = query.trim();
    if (!searchText) {
      setStatusMessage("Enter a city, village, hotel, station, airport or landmark to search.");
      return;
    }

    const exactKnown = knownLocations.find((place) => place.name.toLocaleLowerCase() === searchText.toLocaleLowerCase());
    if (exactKnown) {
      const result = { name: exactKnown.name, address: exactKnown.detail, latitude: exactKnown.latitude, longitude: exactKnown.longitude };
      setResults([result]);
      updateSelection(result);
      mapRef.current?.setZoom(12);
      return;
    }

    setIsSearching(true);
    setStatusMessage("");
    setResults([]);
    try {
      const response = await fetch(`/api/map/locations?query=${encodeURIComponent(searchText)}`, { cache: "no-store" });
      const data = await response.json() as { results?: PlaceResult[]; error?: string };
      if (!response.ok) throw new Error(data.error || "Place search is unavailable right now.");
      if (!data.results?.length) {
        setStatusMessage("No matching places found. Try another search or click the map to pin a location.");
      } else {
        setResults(data.results);
        if (data.results.length === 1) {
          updateSelection(data.results[0]);
          mapRef.current?.setZoom(13);
        }
      }
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Place search is unavailable right now.");
    } finally {
      setIsSearching(false);
    }
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setStatusMessage("This browser does not provide location access. Search for a place or choose it on the map.");
      return;
    }
    setIsLocating(true);
    setStatusMessage("");
    navigator.geolocation.getCurrentPosition(async (position) => {
      const next = {
        name: "Current location",
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
      updateSelection(next);
      mapRef.current?.setZoom(14);
      const place = await lookupAddress(next.latitude, next.longitude);
      if (place) updateSelection({ ...next, name: place.name || next.name, address: place.address });
      setIsLocating(false);
    }, (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? "Location permission was denied. You can still search or pin a place manually."
        : error.code === error.TIMEOUT
          ? "Location took too long to respond. Please try again or choose a place manually."
          : "Your location is unavailable. Please search or choose a place on the map.";
      setStatusMessage(message);
      setIsLocating(false);
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 0 });
  }

  function confirmSelection() {
    onConfirm({ ...selected, source: "map" });
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="starting-map-title"
      aria-describedby="starting-map-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === dialogRef.current) onClose(); }}
      className="m-auto max-h-[94dvh] w-[min(96vw,920px)] max-w-none overflow-hidden rounded-2xl border-0 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/60"
    >
      <div className="flex max-h-[94dvh] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-4 py-4 sm:px-6">
          <div>
            <h2 id="starting-map-title" className="text-lg font-extrabold text-[#12304a] sm:text-xl">Choose a starting point</h2>
            <p id="starting-map-description" className="mt-1 text-sm text-slate-500">Search for a place or click the map, then drag the pin to adjust it.</p>
          </div>
          <button type="button" aria-label="Cancel map selection" onClick={onClose} className="rounded-full p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#1f6b57]"><X size={20} /></button>
        </header>

        <div className="grid min-h-0 gap-4 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0">
            <form onSubmit={searchPlaces} className="flex gap-2">
              <label className="sr-only" htmlFor="journey-map-search">Search for a place</label>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-[#1f6b57]/60 focus-within:ring-2 focus-within:ring-[#1f6b57]/15">
                <Search aria-hidden="true" size={17} className="shrink-0 text-slate-400" />
                <input id="journey-map-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="City, hotel, station, airport…" autoComplete="off" className="min-w-0 flex-1 py-3 text-sm outline-none" />
              </div>
              <button type="submit" disabled={isSearching} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1f6b57] px-4 text-sm font-bold text-white hover:bg-[#174f40] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f6b57]">
                {isSearching ? <LoaderCircle size={16} className="animate-spin" /> : <Search size={16} />}<span className="hidden sm:inline">Search</span>
              </button>
            </form>

            {results.length > 1 && (
              <div role="listbox" aria-label="Place search results" className="mt-2 max-h-32 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
                {results.map((result, index) => (
                  <button key={`${result.latitude}-${result.longitude}-${index}`} type="button" role="option" aria-selected={selected.latitude === result.latitude && selected.longitude === result.longitude} onClick={() => { updateSelection(result); mapRef.current?.setZoom(13); }} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-[#f3f7f3] focus-visible:outline-2 focus-visible:outline-[#1f6b57]">
                    <span className="block text-sm font-bold text-[#12304a]">{result.name}</span><span className="block truncate text-xs text-slate-500">{result.address}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="relative mt-3 h-[min(48dvh,430px)] min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-[#e8eee9] sm:min-h-[320px]">
              <div ref={mapElementRef} aria-label="Interactive map. Click to pin a starting location; drag the marker to adjust." className="absolute inset-0 z-0" />
              {!mapError && (
                <div className="absolute right-3 top-3 z-[500] flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md">
                  <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()} className="grid size-10 place-items-center text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#1f6b57]"><Plus size={18} /></button>
                  <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()} className="grid size-10 place-items-center border-t border-slate-100 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#1f6b57]"><Minus size={18} /></button>
                </div>
              )}
              {mapError && <p role="alert" className="absolute inset-x-4 top-1/2 z-10 -translate-y-1/2 rounded-xl bg-white/95 p-4 text-center text-sm text-slate-600 shadow">{mapError}</p>}
              {tilesUnavailable && !mapError && <p role="status" className="absolute bottom-3 left-3 right-3 z-[500] rounded-lg bg-white/95 px-3 py-2 text-xs text-slate-600 shadow">Map tiles are temporarily unavailable. You can still place a pin and use the coordinates.</p>}
            </div>
            <p className="mt-2 text-[11px] text-slate-400">Map tiles © OpenStreetMap contributors. Availability and usage follow the configured tile provider&apos;s policy.</p>
          </div>

          <aside className="flex flex-col gap-4">
            <button type="button" onClick={useCurrentLocation} disabled={isLocating} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#1f6b57]/25 px-3 py-2 text-sm font-bold text-[#1f6b57] hover:bg-[#f3f7f3] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#1f6b57]">
              {isLocating ? <LoaderCircle size={16} className="animate-spin" /> : <Crosshair size={16} />} Use my current location
            </button>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-400">Popular starting points</h3>
              <div className="mt-2 flex flex-wrap gap-2 lg:flex-col">
                {knownLocations.slice(0, 8).map((place) => (
                  <button key={place.name} type="button" onClick={() => {
                    const result = { name: place.name, address: place.detail, latitude: place.latitude, longitude: place.longitude };
                    setResults([]);
                    updateSelection(result);
                    mapRef.current?.setZoom(12);
                  }} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#1f6b57]/40 hover:bg-[#f3f7f3] focus-visible:outline-2 focus-visible:outline-[#1f6b57] lg:w-full lg:rounded-lg lg:text-left">{place.name}</button>
                ))}
              </div>
            </div>

            <div aria-live="polite" className="rounded-xl bg-[#f7f8f5] p-4">
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#1f6b57]" />
                <div className="min-w-0">
                  <h3 className="break-words text-sm font-extrabold text-[#12304a]">{selected.name}</h3>
                  {selected.address && <p className="mt-1 break-words text-xs leading-5 text-slate-500">{selected.address}</p>}
                  {isResolvingAddress && <p className="mt-1 text-xs text-slate-400">Looking up address…</p>}
                  <p className="mt-2 font-mono text-[11px] text-slate-500">{formatCoordinates(selected.latitude, selected.longitude)}</p>
                </div>
              </div>
            </div>

            {statusMessage && <p role="status" aria-live="polite" className="rounded-lg bg-[#fff8e8] px-3 py-2 text-xs leading-5 text-[#805b13]">{statusMessage}</p>}
          </aside>
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 px-4 py-4 sm:flex-row sm:justify-end sm:px-6">
          <button type="button" onClick={onClose} className="min-h-11 rounded-xl border border-slate-200 px-5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#1f6b57]">Cancel</button>
          <button type="button" onClick={confirmSelection} disabled={Boolean(mapError)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1f6b57] px-5 py-2 text-sm font-bold text-white hover:bg-[#174f40] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f6b57]"><MapPin size={16} /> Use this starting point</button>
        </footer>
      </div>
    </dialog>
  );
}

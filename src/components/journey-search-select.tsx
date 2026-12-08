"use client";

import { useId, useState, type FocusEvent, type KeyboardEvent } from "react";

export type JourneyOption = {
  value: string;
  label: string;
  detail?: string;
};

type JourneySearchSelectProps = {
  id: string;
  label: string;
  value: string;
  options: JourneyOption[];
  placeholder: string;
  onChange: (value: string) => void;
  allowCustom?: boolean;
  otherOption?: boolean;
  emptyMessage?: string;
};

export function JourneySearchSelect({
  id,
  label,
  value,
  options,
  placeholder,
  onChange,
  allowCustom = false,
  otherOption = false,
  emptyMessage = "No matching destinations. Try another search.",
}: JourneySearchSelectProps) {
  const listboxId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matches = normalizedQuery
    ? options.filter((option) => `${option.label} ${option.detail ?? ""}`.toLocaleLowerCase().includes(normalizedQuery))
    : options;
  const canUseCustom = allowCustom && normalizedQuery.length > 0 && !matches.some((option) => option.label.toLocaleLowerCase() === normalizedQuery);
  const resultCount = matches.length + (canUseCustom ? 1 : 0) + (otherOption ? 1 : 0);
  const selectedLabel = options.find((option) => option.value === value)?.label;
  const inputValue = isOpen ? query : selectedLabel ?? (value === "__other__" ? "Other location" : value);

  function choose(nextValue: string) {
    onChange(nextValue);
    setQuery("");
    setActiveIndex(0);
    setIsOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => Math.min(current + 1, Math.max(resultCount - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && isOpen) {
      event.preventDefault();
      if (activeIndex < matches.length) choose(matches[activeIndex].value);
      else if (canUseCustom && activeIndex === matches.length) choose(query.trim());
      else if (otherOption) choose("__other__");
      else if (matches.length === 1) choose(matches[0].value);
    } else if (event.key === "Escape") {
      setIsOpen(false);
      setQuery("");
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsOpen(false);
      setQuery("");
    }
  }

  return (
    <div className="relative mt-2" onBlur={handleBlur}>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-label={label}
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={isOpen && resultCount ? `${listboxId}-option-${activeIndex}` : undefined}
        autoComplete="off"
        value={inputValue}
        placeholder={placeholder}
        className="w-full rounded-md bg-transparent text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[#1f6b57]/40"
        onFocus={() => {
          setQuery("");
          setActiveIndex(0);
          setIsOpen(true);
        }}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(0);
          setIsOpen(true);
        }}
        onKeyDown={handleKeyDown}
      />
      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <p className="px-3 pb-1 pt-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
            {normalizedQuery ? "Matching places" : label === "Destination" ? "Popular Himachal destinations" : "Suggested starting points"}
          </p>
          <div id={listboxId} role="listbox" aria-label={label} className="max-h-64 overflow-y-auto p-1.5">
            {matches.map((option, index) => (
              <button
                key={option.value}
                id={`${listboxId}-option-${index}`}
                type="button"
                role="option"
                aria-selected={value === option.value}
                className={`flex min-h-12 w-full items-start justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-[#f3f7f3] focus-visible:outline-2 focus-visible:outline-[#1f6b57] ${activeIndex === index ? "bg-[#f3f7f3]" : ""}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option.value)}
              >
                <span>
                  <span className="block text-sm font-bold text-[#12304a]">{option.label}</span>
                  {option.detail && <span className="mt-0.5 block text-xs text-slate-500">{option.detail}</span>}
                </span>
                <span className="pt-0.5 text-[10px] font-bold uppercase tracking-wide text-[#1f6b57]">Select</span>
              </button>
            ))}
            {matches.length === 0 && <p className="px-3 py-3 text-sm text-slate-500">{emptyMessage}</p>}
            {canUseCustom && (
              <button
                id={`${listboxId}-option-${matches.length}`}
                type="button"
                role="option"
                aria-selected={value === query.trim()}
                className={`flex min-h-11 w-full items-center rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#1f6b57] hover:bg-[#f3f7f3] focus-visible:outline-2 focus-visible:outline-[#1f6b57] ${activeIndex === matches.length ? "bg-[#f3f7f3]" : ""}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(matches.length)}
                onClick={() => choose(query.trim())}
              >
                Use “{query.trim()}” as a custom starting point
              </button>
            )}
            {otherOption && (
              <button
                id={`${listboxId}-option-${matches.length + (canUseCustom ? 1 : 0)}`}
                type="button"
                role="option"
                aria-selected={value === "__other__"}
                className="flex min-h-11 w-full items-center rounded-lg border-t border-slate-100 px-3 py-2 text-left text-sm font-semibold text-slate-600 hover:bg-[#f3f7f3] focus-visible:outline-2 focus-visible:outline-[#1f6b57]"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose("__other__")}
              >
                Other location · enter a city or town
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { FiCheck, FiSliders, FiX } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { HotelApiItem } from "@/models/hotel";
import AccommodationFilterOptions from "./AccommodationFilterOptions";

export interface AccommodationFilterValues {
  search: string;
  selectedRatings: number[];
  selectedLocations: string[];
  selectedFacilities: string[];
}

interface AccommodationFiltersProps {
  hotels: HotelApiItem[];
  labels: Dictionary["accommodation"]["filters"];
  starLabel: string;
  filters: AccommodationFilterValues;
  activeFilterCount: number;
  hasActiveFilters: boolean;
  sortBy: string;
  onChange: (filters: AccommodationFilterValues) => void;
  onApplyFilters: (filters: AccommodationFilterValues) => void;
  onSortChange: (value: string) => void;
  onClearFilters: () => void;
  locale: string;
}

const EMPTY_FILTERS: AccommodationFilterValues = {
  search: "",
  selectedRatings: [],
  selectedLocations: [],
  selectedFacilities: [],
};

function getFilterCount(filters: AccommodationFilterValues) {
  return (
    filters.selectedRatings.length +
    filters.selectedLocations.length +
    filters.selectedFacilities.length +
    (filters.search.trim() ? 1 : 0)
  );
}

export default function AccommodationFilters({
  hotels,
  labels,
  starLabel,
  filters,
  activeFilterCount,
  hasActiveFilters,
  sortBy,
  onChange,
  onApplyFilters,
  onSortChange,
  onClearFilters,
  locale,
}: AccommodationFiltersProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [draftFilters, setDraftFilters] =
    useState<AccommodationFilterValues>(filters);
  const shouldReduceMotion = useReducedMotion();
  const draftFilterCount = getFilterCount(draftFilters);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  const openDrawer = () => {
    setDraftFilters(filters);
    setIsMobileOpen(true);
  };

  const handleApply = () => {
    onApplyFilters(draftFilters);
    setIsMobileOpen(false);
  };

  return (
    <>
      <aside className="sticky top-24 hidden self-start rounded-2xl border border-[#013E51]/10 bg-white p-4 shadow-sm lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#013E51]">
            {labels.filterTitle}
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#013E51] hover:text-[#8B5E34]"
            >
              <FiX className="h-3.5 w-3.5" />
              {labels.clearFilters}
            </button>
          )}
        </div>
        <AccommodationFilterOptions
          hotels={hotels}
          labels={labels}
          starLabel={starLabel}
          filters={filters}
          onChange={onChange}
          locale={locale}
        />
      </aside>

      <div className="flex items-center justify-between gap-3 lg:hidden">
        <button
          type="button"
          onClick={openDrawer}
          aria-expanded={isMobileOpen}
          aria-controls="accommodation-mobile-filters"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#013E51]/15 bg-white px-4 text-sm font-bold text-[#013E51] shadow-sm transition-colors hover:bg-[#FAF7F2]"
        >
          <FiSliders className="h-4 w-4" />
          <span>{labels.showFilters}</span>
          {activeFilterCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#013E51] px-1 text-[10px] text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
        <label className="flex min-w-0 items-center text-sm text-[#013E51]">
          <span className="sr-only">{labels.sortLabel}</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="max-w-[52vw] rounded-xl border border-[#013E51]/15 bg-white px-3 py-2.5 text-sm text-[#013E51] focus:border-[#013E51] focus:outline-none focus:ring-2 focus:ring-[#E8B34A]/50"
          >
            <option value="recommended">{labels.recommended}</option>
            <option value="rating">{labels.topRated}</option>
            <option value="name">{labels.nameAscending}</option>
          </select>
        </label>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.button
            key="accommodation-filter-backdrop"
            type="button"
            aria-label={labels.closeFilters}
            onClick={() => setIsMobileOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.22 }}
            className="fixed inset-0 z-[70] bg-[#012B39]/55 backdrop-blur-[2px] lg:hidden"
          />
        )}
        {isMobileOpen && (
          <motion.aside
            key="accommodation-filter-drawer"
            id="accommodation-mobile-filters"
            role="dialog"
            aria-modal="true"
            aria-labelledby="accommodation-filter-title"
            initial={{ x: shouldReduceMotion ? 0 : "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: shouldReduceMotion ? 0 : "-100%" }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-y-0 left-0 z-[71] flex w-[min(90vw,26rem)] flex-col bg-white shadow-2xl lg:hidden"
          >
              <header className="flex shrink-0 items-center justify-between border-b border-[#013E51]/10 px-5 py-4">
                <div>
                  <h2
                    id="accommodation-filter-title"
                    className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#013E51]"
                  >
                    {labels.filterTitle}
                  </h2>
                  {draftFilterCount > 0 && (
                    <p className="mt-0.5 text-xs text-[#013E51]/60">
                      {draftFilterCount} {labels.selected}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label={labels.closeFilters}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-[#013E51] transition-colors hover:bg-[#FAF7F2]"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
                <AccommodationFilterOptions
                  hotels={hotels}
                  labels={labels}
                  starLabel={starLabel}
                  filters={draftFilters}
                  onChange={setDraftFilters}
                  locale={locale}
                  expandGroups
                />
              </div>

              <footer className="flex shrink-0 gap-3 border-t border-[#013E51]/10 bg-white px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                {draftFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setDraftFilters(EMPTY_FILTERS)}
                    className="min-h-12 rounded-xl border border-[#013E51]/20 px-4 text-sm font-semibold text-[#013E51] transition-colors hover:bg-[#FAF7F2]"
                  >
                    {labels.clearFilters}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#013E51] px-5 text-sm font-bold text-white transition-colors hover:bg-[#024f68]"
                >
                  <FiCheck className="h-4 w-4" />
                  {labels.applyFilters}
                  {draftFilterCount > 0 && (
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">
                      {draftFilterCount}
                    </span>
                  )}
                </button>
              </footer>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

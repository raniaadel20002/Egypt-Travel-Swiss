"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiChevronDown, FiSearch } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { HotelApiItem } from "@/models/hotel";
import { resolveIconComponent } from "@/shared/utils/iconRegistry";
import { AccommodationFilterValues } from "./AccommodationFilters";

interface AccommodationFilterOptionsProps {
  hotels: HotelApiItem[];
  labels: Dictionary["accommodation"]["filters"];
  starLabel: string;
  filters: AccommodationFilterValues;
  onChange: (filters: AccommodationFilterValues) => void;
  locale: string;
  expandGroups?: boolean;
}

export default function AccommodationFilterOptions({
  hotels,
  labels,
  starLabel,
  filters,
  onChange,
  locale,
  expandGroups = false,
}: AccommodationFilterOptionsProps) {
  const shouldReduceMotion = useReducedMotion();
  const locations = Array.from(
    new Set(
      hotels
        .map((hotel) => hotel.location?.trim())
        .filter((value): value is string => Boolean(value))
    )
  ).sort((a, b) => a.localeCompare(b, locale));
  const facilities = new Map<string, { label: string; icon: string }>();

  hotels.forEach((hotel) => {
    hotel.facilities?.forEach((item) => {
      [item.name, ...(item.values || [])].forEach((value) => {
        const label = value?.trim();
        if (label && !facilities.has(label.toLowerCase())) {
          facilities.set(label.toLowerCase(), { label, icon: item.icon });
        }
      });
    });
  });

  const sortedFacilities = Array.from(facilities.values()).sort((a, b) =>
    a.label.localeCompare(b.label, locale)
  );
  const checkboxClassName =
    "h-4 w-4 rounded border-[#013E51]/30 accent-[#013E51] focus:ring-2 focus:ring-[#E8B34A]/50";
  const itemVariants = {
    hidden: shouldReduceMotion ? {} : { opacity: 0, x: -10 },
    visible: shouldReduceMotion
      ? {}
      : { opacity: 1, x: 0, transition: { duration: 0.28 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: shouldReduceMotion
            ? {}
            : { staggerChildren: 0.055, delayChildren: 0.04 },
        },
      }}
      className="space-y-3"
    >
      <motion.label variants={itemVariants} className="block">
        <span className="mb-1.5 block text-xs font-semibold text-[#013E51]">
          {labels.searchLabel}
        </span>
        <span className="relative block">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#013E51]/50" />
          <input
            type="search"
            value={filters.search}
            onChange={(event) =>
              onChange({ ...filters, search: event.target.value })
            }
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-xl border border-[#013E51]/15 bg-[#FAF7F2] py-2.5 pl-9 pr-3 text-sm text-[#013E51] placeholder:text-[#013E51]/45 focus:border-[#013E51] focus:outline-none focus:ring-2 focus:ring-[#E8B34A]/50"
          />
        </span>
      </motion.label>

      {locations.length > 0 && (
        <motion.details
          variants={itemVariants}
          open={expandGroups}
          className="group border-t border-[#013E51]/10 pt-3"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#013E51]">
            <span>{labels.locationLabel}</span>
            <span className="flex items-center gap-2">
              {filters.selectedLocations.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F0E3D3] px-1 text-[10px]">
                  {filters.selectedLocations.length}
                </span>
              )}
              <FiChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <div
            className={`mt-2 space-y-1 pr-1 ${
              expandGroups ? "" : "max-h-36 overflow-y-auto"
            }`}
          >
            {locations.map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs text-[#013E51]/80 transition-colors hover:bg-[#FAF7F2]"
              >
                <input
                  type="checkbox"
                  checked={filters.selectedLocations.includes(item)}
                  onChange={() =>
                    onChange({
                      ...filters,
                      selectedLocations: filters.selectedLocations.includes(
                        item
                      )
                        ? filters.selectedLocations.filter(
                            (location) => location !== item
                          )
                        : [...filters.selectedLocations, item],
                    })
                  }
                  className={checkboxClassName}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </motion.details>
      )}

      <motion.details
        variants={itemVariants}
        open={expandGroups}
        className="group border-t border-[#013E51]/10 pt-3"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#013E51]">
          <span>{labels.ratingLabel}</span>
          <span className="flex items-center gap-2">
            {filters.selectedRatings.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F0E3D3] px-1 text-[10px]">
                {filters.selectedRatings.length}
              </span>
            )}
            <FiChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <div className="mt-2 space-y-1">
          {[5, 4, 3, 2, 1].map((stars) => (
            <label
              key={stars}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs text-[#013E51]/80 transition-colors hover:bg-[#FAF7F2]"
            >
              <input
                type="checkbox"
                checked={filters.selectedRatings.includes(stars)}
                onChange={() =>
                  onChange({
                    ...filters,
                    selectedRatings: filters.selectedRatings.includes(stars)
                      ? filters.selectedRatings.filter(
                          (rating) => rating !== stars
                        )
                      : [...filters.selectedRatings, stars],
                  })
                }
                className={checkboxClassName}
              />
              <span className="flex items-center gap-2">
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: stars }, (_, index) => (
                    <FaStar
                      key={index}
                      className="h-3 w-3 text-[#D99D33]"
                    />
                  ))}
                </span>
                <span>
                  {stars} {starLabel}
                </span>
              </span>
            </label>
          ))}
        </div>
      </motion.details>

      {sortedFacilities.length > 0 && (
        <motion.details
          variants={itemVariants}
          open={expandGroups}
          className="group border-t border-[#013E51]/10 pt-3"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#013E51]">
            <span>{labels.facilitiesLabel}</span>
            <span className="flex items-center gap-2">
              {filters.selectedFacilities.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F0E3D3] px-1 text-[10px]">
                  {filters.selectedFacilities.length}
                </span>
              )}
              <FiChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </span>
          </summary>
          <div
            className={`mt-2 space-y-1 pr-1 ${
              expandGroups ? "" : "max-h-48 overflow-y-auto"
            }`}
          >
            {sortedFacilities.map((item) => {
              const FacilityIcon = resolveIconComponent(item.icon);
              return (
                <label
                  key={item.label}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs text-[#013E51]/80 transition-colors hover:bg-[#FAF7F2]"
                >
                  <input
                    type="checkbox"
                    checked={filters.selectedFacilities.includes(item.label)}
                    onChange={() =>
                      onChange({
                        ...filters,
                        selectedFacilities:
                          filters.selectedFacilities.includes(item.label)
                            ? filters.selectedFacilities.filter(
                                (facility) => facility !== item.label
                              )
                            : [...filters.selectedFacilities, item.label],
                      })
                    }
                    className={checkboxClassName}
                  />
                  <FacilityIcon
                    className="h-4 w-4 shrink-0 text-[#8B5E34]"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </label>
              );
            })}
          </div>
        </motion.details>
      )}
    </motion.div>
  );
}

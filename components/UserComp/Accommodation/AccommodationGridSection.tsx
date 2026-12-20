"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useHotelsQuery } from "@/features/hotels/useHotels";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { useInfiniteScroll } from "@/shared/utils/useInfiniteScroll";
import AccommodationCard from "./AccommodationCard";
import AccommodationCardSkeleton from "./AccommodationCardSkeleton";
import AccommodationFilters, {
  AccommodationFilterValues,
} from "./AccommodationFilters";
import { ErrorState, EmptyState } from "./AccommodationStates";

export default function AccommodationGridSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dictionary: dict } = useLocale();

  const qParam = searchParams.get("q") || "";
  const parsedRate = Number(searchParams.get("rate"));
  const rateParam =
    searchParams.get("rate") && parsedRate >= 1 && parsedRate <= 5
      ? parsedRate
      : undefined;
  const [filters, setFilters] = useState<AccommodationFilterValues>({
    search: qParam,
    selectedRatings: rateParam !== undefined ? [rateParam] : [],
    selectedLocations: [],
    selectedFacilities: [],
  });
  const [sortBy, setSortBy] = useState("recommended");
  const [visibleCount, setVisibleCount] = useState(6);

  const backendLanguage = localeToBackendLanguage(locale);
  const filterLabels = dict.accommodation.filters;

  const {
    data: hotels,
    isLoading,
    isError,
    refetch,
  } = useHotelsQuery({
    Language: backendLanguage,
    IsActive: true,
  });

  const filteredHotels = useMemo(() => {
    const normalizedSearch = filters.search.trim().toLowerCase();

    const result = (hotels || []).filter((hotel) => {
      const searchableFields = [
        hotel.name,
        hotel.location,
        hotel.description,
        ...(hotel.facilities || []).flatMap((item) => [
          item.name,
          ...(item.values || []),
        ]),
      ];
      const matchesSearch =
        !normalizedSearch ||
        searchableFields.some((value) =>
          value?.toLowerCase().includes(normalizedSearch)
        );
      const matchesLocation =
        filters.selectedLocations.length === 0 ||
        filters.selectedLocations.includes(hotel.location?.trim() || "");
      const matchesRating =
        filters.selectedRatings.length === 0 ||
        filters.selectedRatings.includes(hotel.rate);
      const matchesFacility =
        filters.selectedFacilities.length === 0 ||
        filters.selectedFacilities.some((selectedFacility) =>
          (hotel.facilities || []).some((item) =>
            [item.name, ...(item.values || [])].some(
              (value) =>
                value?.trim().toLowerCase() === selectedFacility.toLowerCase()
            )
          )
        );

      return (
        matchesSearch && matchesLocation && matchesRating && matchesFacility
      );
    });

    if (sortBy === "rating") {
      result.sort((a, b) => b.rate - a.rate);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name, locale));
    }

    return result;
  }, [
    hotels,
    locale,
    filters,
    sortBy,
  ]);

  const hasActiveFilters = Boolean(
    filters.search.trim() ||
      filters.selectedRatings.length > 0 ||
      filters.selectedLocations.length > 0 ||
      filters.selectedFacilities.length > 0 ||
      sortBy !== "recommended"
  );

  const activeFilterCount =
    filters.selectedRatings.length +
    filters.selectedLocations.length +
    filters.selectedFacilities.length +
    (filters.search.trim() ? 1 : 0);

  const handleClearFilters = () => {
    router.push(`/${locale}/accommodation`);
    setFilters({
      search: "",
      selectedRatings: [],
      selectedLocations: [],
      selectedFacilities: [],
    });
    setSortBy("recommended");
  };

  const hasHotels = Boolean(hotels && hotels.length > 0);
  const showFilters = !isLoading && !isError && hasHotels;

  useEffect(() => {
    setVisibleCount(6);
  }, [filters, sortBy]);

  const visibleHotels = useMemo(
    () => filteredHotels.slice(0, visibleCount),
    [filteredHotels, visibleCount]
  );

  const hasMoreHotels = visibleCount < filteredHotels.length;

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 6);
  }, []);

  const sentinelRef = useInfiniteScroll({
    hasMore: hasMoreHotels,
    isLoading,
    onLoadMore: handleLoadMore,
  });

  return (
    <section id="inquiry" className="w-full py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1720px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
          {showFilters && (
            <AccommodationFilters
              hotels={hotels || []}
              labels={filterLabels}
              starLabel={dict.accommodation.card.star}
              filters={filters}
              activeFilterCount={activeFilterCount}
              hasActiveFilters={hasActiveFilters}
              sortBy={sortBy}
              onChange={setFilters}
              onApplyFilters={setFilters}
              onSortChange={setSortBy}
              onClearFilters={handleClearFilters}
              locale={locale}
            />
          )}

          <div className={`min-w-0 ${showFilters ? "" : "lg:col-span-2"}`}>
            {showFilters && (
              <div className="mb-5 hidden justify-end lg:flex">
                <label className="flex items-center gap-2 text-sm text-[#013E51]">
                  <span className="sr-only">{filterLabels.sortLabel}</span>
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="rounded-xl border border-[#013E51]/15 bg-white px-3 py-2.5 text-sm text-[#013E51] focus:border-[#013E51] focus:outline-none focus:ring-2 focus:ring-[#E8B34A]/50"
                  >
                    <option value="recommended">
                      {filterLabels.recommended}
                    </option>
                    <option value="rating">{filterLabels.topRated}</option>
                    <option value="name">{filterLabels.nameAscending}</option>
                  </select>
                </label>
              </div>
            )}

            {isLoading && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3 sm:gap-8">
                <AccommodationCardSkeleton index={0} />
                <AccommodationCardSkeleton index={1} />
                <AccommodationCardSkeleton index={2} />
              </div>
            )}

            {!isLoading && isError && (
              <ErrorState
                dict={dict.accommodation.states}
                onRetry={() => refetch()}
              />
            )}

            {!isLoading && !isError && !hasHotels && (
              <EmptyState dict={dict.accommodation.states} />
            )}

            {showFilters &&
              (filteredHotels.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3 sm:gap-8">
                    <AnimatePresence mode="sync">
                      {visibleHotels.map((hotel, index) => (
                        <AccommodationCard
                          key={hotel.id}
                          hotel={hotel}
                          index={index}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                  <div
                    ref={sentinelRef}
                    className="h-6 w-full"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="rounded-2xl border border-[#013E51]/10 bg-white px-6 py-12 text-center shadow-sm">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#013E51]">
                    {filterLabels.noResults}
                  </h3>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#013E51] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#024f68]"
                  >
                    <FiX className="h-4 w-4" />
                    {filterLabels.clearFilters}
                  </button>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

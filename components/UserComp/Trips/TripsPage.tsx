"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { useInfiniteScroll } from "@/shared/utils/useInfiniteScroll";
import { useInfinitePublicTripsQuery } from "@/features/trips/usePublicTrips";
import TripsHeroBanner from "./TripsHeroBanner";
import TripsFiltersPanel, { TripsFilterValues } from "./TripsFiltersPanel";
import TripsGrid from "./TripsGrid";
import TripCardSkeleton from "./TripCardSkeleton";
import PageLogoWatermark from "@/components/UserComp/Common/PageLogoWatermark";

const PAGE_SIZE = 6;

export default function TripsPage() {
  const { locale } = useLocale();
  const searchParams = useSearchParams();

  const initialTypeId = searchParams.get("type")
    ? Number(searchParams.get("type"))
    : undefined;
  const initialDestId = searchParams.get("dest")
    ? Number(searchParams.get("dest"))
    : undefined;
  const initialCategory = searchParams.get("cat")
    ? Number(searchParams.get("cat"))
    : undefined;
  const initialMinPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;
  const initialMaxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;
  const initialSearch = searchParams.get("q") || "";

  const [filters, setFilters] = useState<TripsFilterValues>({
    typeId: initialTypeId,
    destinationId: initialDestId,
    category: initialCategory,
    minPrice: initialMinPrice,
    maxPrice: initialMaxPrice,
    search: initialSearch,
  });

  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);

  useEffect(() => {
    const qSearch = searchParams.get("q") || "";
    setFilters({
      typeId: searchParams.get("type") ? Number(searchParams.get("type")) : undefined,
      destinationId: searchParams.get("dest") ? Number(searchParams.get("dest")) : undefined,
      category: searchParams.get("cat") ? Number(searchParams.get("cat")) : undefined,
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      search: qSearch,
    });
    setDebouncedSearch(qSearch);
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data,
    isLoading,
    isError,
    isFetching,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = useInfinitePublicTripsQuery(
    {
      typeId: filters.typeId,
      destinationId: filters.destinationId,
      category: filters.category,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      search: debouncedSearch,
      language: backendLanguage,
    },
    PAGE_SIZE
  );

  const allTrips = useMemo(() => {
    return data?.pages.flatMap((page) => page) ?? [];
  }, [data]);

  const handleLoadMore = useCallback(() => {
    fetchNextPage();
  }, [fetchNextPage]);

  const sentinelRef = useInfiniteScroll({
    hasMore: Boolean(hasNextPage),
    isLoading: isFetchingNextPage,
    onLoadMore: handleLoadMore,
  });

  const handleFilterChange = (nextFilters: TripsFilterValues) => {
    setFilters(nextFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      typeId: undefined,
      destinationId: undefined,
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      search: "",
    });
    setDebouncedSearch("");
  };

  return (
    <div className="w-full bg-[#F7EDE1] min-h-screen">
      {/* Hero Banner */}
      <TripsHeroBanner />

      {/* Main Content Area */}
      <div className="relative isolate overflow-hidden">
        <PageLogoWatermark />
        <main className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 py-8 sm:py-12 lg:py-16 space-y-6 sm:space-y-8 lg:space-y-10">
          {/* Filters Panel */}
          <TripsFiltersPanel
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {/* Error State */}
          {isError && !isLoading ? (
            <div className="bg-white rounded-[28px] p-8 sm:p-12 text-center shadow-[0px_12px_32px_0px_#013E511A] border border-red-200 max-w-xl mx-auto space-y-4 font-[family-name:var(--font-lato)]">
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 mx-auto flex items-center justify-center">
                <FiAlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#013E51]">
                Failed to load trips
              </h3>
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#013E51] hover:bg-[#024f67] text-white text-sm font-semibold transition-colors disabled:opacity-50 cursor-pointer"
              >
                <FiRefreshCw
                  className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
                />
                <span>Retry</span>
              </button>
            </div>
          ) : (
            /* Trips Grid */
            <TripsGrid
              trips={allTrips}
              isLoading={isLoading}
              onClearFilters={handleResetFilters}
            />
          )}

          {/* Next Page Skeletons */}
          {isFetchingNextPage && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {Array.from({ length: 3 }).map((_, idx) => (
                <TripCardSkeleton key={`next-${idx}`} />
              ))}
            </div>
          )}

          {/* Endless Scroll Sentinel */}
          <div ref={sentinelRef} className="h-6 w-full" aria-hidden="true" />
        </main>
      </div>
    </div>
  );
}

import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
} from "@tanstack/react-query";
import { getTrips } from "@/clientApi/tripsApi";
import { TripApiItem, TripsQueryParams } from "@/models/trip";

export interface PublicTripsFilters {
  typeId?: number;
  destinationId?: number;
  category?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  language?: TripsQueryParams["language"];
}

export const PUBLIC_TRIPS_QUERY_KEY = ["publicTrips"] as const;

export function usePublicTripsQuery(filters: PublicTripsFilters) {
  const queryParams: TripsQueryParams = {
    PageNumber: 1,
    PageSize: 100,
    includeInactive: false,
    TypeId: filters.typeId,
    DestinationId: filters.destinationId,
    Category: filters.category,
    MinPrice: filters.minPrice,
    MaxPrice: filters.maxPrice,
    SearchItem: filters.search?.trim() ? filters.search.trim() : undefined,
    language: filters.language || "EN",
  };

  return useQuery<TripApiItem[]>({
    queryKey: [...PUBLIC_TRIPS_QUERY_KEY, queryParams],
    queryFn: () => getTrips(queryParams),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
}

export function useInfinitePublicTripsQuery(
  filters: PublicTripsFilters,
  pageSize = 6
) {
  const baseParams: Omit<TripsQueryParams, "PageNumber"> = {
    PageSize: pageSize,
    includeInactive: false,
    TypeId: filters.typeId,
    DestinationId: filters.destinationId,
    Category: filters.category,
    MinPrice: filters.minPrice,
    MaxPrice: filters.maxPrice,
    SearchItem: filters.search?.trim() ? filters.search.trim() : undefined,
    language: filters.language || "EN",
  };

  return useInfiniteQuery<TripApiItem[]>({
    queryKey: [...PUBLIC_TRIPS_QUERY_KEY, "infinite", baseParams],
    queryFn: ({ pageParam = 1 }) =>
      getTrips({
        ...baseParams,
        PageNumber: pageParam as number,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length < pageSize) {
        return undefined;
      }
      return allPages.length + 1;
    },
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
}

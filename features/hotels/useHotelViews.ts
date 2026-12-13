"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createHotelView,
  deleteHotelView,
  getHotelViewAllLanguages,
  getHotelViewById,
  getHotelViews,
  updateHotelView,
} from "@/clientApi/hotelViewsApi";
import {
  CreateHotelViewPayload,
  HotelViewsQueryParams,
  UpdateHotelViewPayload,
} from "@/models/hotelRoomConfig";
import { HOTELS_QUERY_KEYS } from "./useHotels";

export const HOTEL_VIEWS_QUERY_KEY = ["hotelViews"] as const;

export function useHotelViewsQuery(
  params?: HotelViewsQueryParams,
  enabled = true
) {
  return useQuery({
    queryKey: [...HOTEL_VIEWS_QUERY_KEY, params],
    queryFn: () => getHotelViews(params),
    enabled,
    staleTime: 0,
  });
}

export function useHotelViewDetailQuery(
  id?: number,
  language?: string,
  enabled = true
) {
  return useQuery({
    queryKey: [...HOTEL_VIEWS_QUERY_KEY, "detail", id, language],
    queryFn: () => getHotelViewById(id!, language),
    enabled: Boolean(id) && enabled,
  });
}

export function useHotelViewAllLanguagesQuery(id?: number, enabled = true) {
  return useQuery({
    queryKey: [...HOTEL_VIEWS_QUERY_KEY, "multiLang", id],
    queryFn: () => getHotelViewAllLanguages(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 0,
  });
}

export function useCreateHotelViewMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateHotelViewPayload) => createHotelView(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HOTEL_VIEWS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: HOTELS_QUERY_KEYS.all });
    },
  });
}

export function useUpdateHotelViewMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateHotelViewPayload) => updateHotelView(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HOTEL_VIEWS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: HOTELS_QUERY_KEYS.all });
    },
  });
}

export function useDeleteHotelViewMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteHotelView(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HOTEL_VIEWS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: HOTELS_QUERY_KEYS.all });
    },
  });
}

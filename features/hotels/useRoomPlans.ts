"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createRoomPlan,
  deleteRoomPlan,
  getRoomPlanById,
  getRoomPlans,
  updateRoomPlan,
} from "@/clientApi/roomPlansApi";
import {
  CreateRoomPlanPayload,
  UpdateRoomPlanPayload,
} from "@/models/hotelRoomConfig";

export const ROOM_PLANS_QUERY_KEY = ["roomPlans"] as const;

export function useRoomPlansQuery(enabled = true) {
  return useQuery({
    queryKey: ROOM_PLANS_QUERY_KEY,
    queryFn: () => getRoomPlans(),
    enabled,
    staleTime: 60 * 1000,
  });
}

export function useRoomPlanDetailQuery(id?: number, enabled = true) {
  return useQuery({
    queryKey: [...ROOM_PLANS_QUERY_KEY, "detail", id],
    queryFn: () => getRoomPlanById(id!),
    enabled: Boolean(id) && enabled,
  });
}

export function useCreateRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateRoomPlanPayload) => createRoomPlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
    },
  });
}

export function useUpdateRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateRoomPlanPayload) => updateRoomPlan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
    },
  });
}

export function useDeleteRoomPlanMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteRoomPlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ROOM_PLANS_QUERY_KEY });
    },
  });
}

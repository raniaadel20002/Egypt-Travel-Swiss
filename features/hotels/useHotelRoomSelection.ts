"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useRatePlansQuery } from "./useRatePlans";
import { useRoomPlansQuery } from "./useRoomPlans";
import { useHotelViewsQuery } from "./useHotelViews";
import {
  HotelApiItem,
  HotelRatePlanApiItem,
  HotelViewSimpleApiItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import type { SelectedRoomItem } from "@/components/UserComp/Accommodation/HotelRoomSelectionStep";

export function useHotelRoomSelection(hotel: HotelApiItem, backendLang: string) {
  const ratePlansQuery = useRatePlansQuery({ HotelId: hotel.id, Language: backendLang });
  const roomPlansQuery = useRoomPlansQuery();
  const hotelViewsQuery = useHotelViewsQuery({ HotelId: hotel.id, Language: backendLang });

  const availableRatePlans: HotelRatePlanApiItem[] = useMemo(() => {
    const live = ratePlansQuery.data;
    if (live && live.length > 0) return live;
    return hotel.ratePlans?.length ? hotel.ratePlans : [];
  }, [ratePlansQuery.data, hotel.ratePlans]);

  const availableRoomPlans: RoomPlanApiItem[] = useMemo(
    () => roomPlansQuery.data || [],
    [roomPlansQuery.data]
  );

  const availableHotelViews: HotelViewSimpleApiItem[] = useMemo(() => {
    const live = hotelViewsQuery.data;
    if (live && live.length > 0) {
      return live.map((v) => ({ id: v.id, name: v.name }));
    }
    return hotel.hotelViews?.length ? hotel.hotelViews : [];
  }, [hotelViewsQuery.data, hotel.hotelViews]);

  const [selectedRooms, setSelectedRooms] = useState<SelectedRoomItem[]>([]);

  useEffect(() => {
    if (availableRatePlans.length === 0) return;

    const firstRatePlan = availableRatePlans[0];
    const firstRoomPlan = availableRoomPlans[0];
    const firstView = availableHotelViews[0];

    setSelectedRooms((prev) => {
      if (prev.length === 0) {
        return [
          {
            id: "room-initial-1",
            ratePlanId: firstRatePlan.id,
            ratePlanName: firstRatePlan.name,
            roomPlanId: firstRoomPlan?.id || 0,
            roomPlanName: firstRoomPlan?.name || "",
            maxAdultPerson: firstRoomPlan?.maxAdultPerson || 6,
            roomViewId: firstView?.id || 0,
            roomViewName: firstView?.name || "",
            adults: 1,
            children: 0,
            infants: 0,
          },
        ];
      }

      let changed = false;
      const synced = prev.map((r) => {
        let next = r;
        if (!availableRatePlans.some((p) => p.id === next.ratePlanId)) {
          changed = true;
          next = { ...next, ratePlanId: firstRatePlan.id, ratePlanName: firstRatePlan.name };
        }
        if (
          firstRoomPlan &&
          (!next.roomPlanId || !availableRoomPlans.some((rp) => rp.id === next.roomPlanId))
        ) {
          changed = true;
          const maxA = firstRoomPlan.maxAdultPerson || 6;
          next = {
            ...next,
            roomPlanId: firstRoomPlan.id,
            roomPlanName: firstRoomPlan.name,
            maxAdultPerson: maxA,
            adults: Math.max(1, Math.min(next.adults, maxA)),
          };
        }
        if (
          firstView &&
          (!next.roomViewId || !availableHotelViews.some((v) => v.id === next.roomViewId))
        ) {
          changed = true;
          next = { ...next, roomViewId: firstView.id, roomViewName: firstView.name };
        }
        return next;
      });
      return changed ? synced : prev;
    });
  }, [availableRatePlans, availableRoomPlans, availableHotelViews]);

  const handleAddRoom = (ratePlan: HotelRatePlanApiItem) => {
    const defaultRoomPlan = availableRoomPlans[0];
    const defaultView = availableHotelViews[0];
    setSelectedRooms((prev) => [
      ...prev,
      {
        id: `room-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ratePlanId: ratePlan.id,
        ratePlanName: ratePlan.name,
        roomPlanId: defaultRoomPlan?.id || 0,
        roomPlanName: defaultRoomPlan?.name || "",
        maxAdultPerson: defaultRoomPlan?.maxAdultPerson || 6,
        roomViewId: defaultView?.id || 0,
        roomViewName: defaultView?.name || "",
        adults: 1,
        children: 0,
        infants: 0,
      },
    ]);
    toast.success(`Added ${ratePlan.name} to your reservation.`);
  };

  const handleRemoveRoom = (roomId: string) => {
    setSelectedRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  const handleUpdateOccupancy = (
    roomId: string,
    field: "adults" | "children" | "infants",
    delta: number
  ) => {
    setSelectedRooms((prev) =>
      prev.map((r) => {
        if (r.id !== roomId) return r;
        const maxVal = field === "adults" ? r.maxAdultPerson || 6 : field === "children" ? 4 : 3;
        const minVal = field === "adults" ? 1 : 0;
        return { ...r, [field]: Math.max(minVal, Math.min(maxVal, r[field] + delta)) };
      })
    );
  };

  const handleUpdateRatePlan = (roomId: string, newPlanId: number) => {
    const found = availableRatePlans.find((p) => p.id === newPlanId);
    if (!found) return;
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId ? { ...r, ratePlanId: found.id, ratePlanName: found.name } : r
      )
    );
  };

  const handleUpdateRoomPlan = (roomId: string, newRoomPlanId: number) => {
    const found = availableRoomPlans.find((p) => p.id === newRoomPlanId);
    if (!found) return;
    const maxAdults = found.maxAdultPerson || 6;
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId
          ? {
              ...r,
              roomPlanId: found.id,
              roomPlanName: found.name,
              maxAdultPerson: maxAdults,
              adults: Math.max(1, Math.min(r.adults, maxAdults)),
            }
          : r
      )
    );
  };

  const handleUpdateRoomView = (roomId: string, newRoomViewId: number) => {
    const found = availableHotelViews.find((v) => v.id === newRoomViewId);
    if (!found) return;
    setSelectedRooms((prev) =>
      prev.map((r) =>
        r.id === roomId ? { ...r, roomViewId: found.id, roomViewName: found.name } : r
      )
    );
  };

  return {
    availableRatePlans,
    availableRoomPlans,
    availableHotelViews,
    selectedRooms,
    handleAddRoom,
    handleRemoveRoom,
    handleUpdateOccupancy,
    handleUpdateRatePlan,
    handleUpdateRoomPlan,
    handleUpdateRoomView,
  };
}

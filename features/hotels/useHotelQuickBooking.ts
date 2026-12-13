"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCreateHotelBookingMutation } from "./useHotelBookings";
import { useRatePlansQuery } from "./useRatePlans";
import { useRoomPlansQuery } from "./useRoomPlans";
import { useHotelViewsQuery } from "./useHotelViews";
import { useBookingReceiptStore } from "@/features/bookings/useBookingReceiptStore";
import { buildHotelReceiptSnapshot } from "@/shared/utils/bookingReceiptBuilders";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import { HotelApiItem } from "@/models/hotel";

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export function useHotelQuickBooking(
  hotel: HotelApiItem,
  onSuccessClose?: () => void
) {
  const router = useRouter();
  const { locale } = useLocale();
  const backendLang = (locale || "en").toUpperCase();
  const minCheckIn = getTomorrowDateString();

  const ratePlansQuery = useRatePlansQuery({ HotelId: hotel.id, Language: backendLang });
  const roomPlansQuery = useRoomPlansQuery();
  const hotelViewsQuery = useHotelViewsQuery({ HotelId: hotel.id, Language: backendLang });

  const ratePlans = useMemo(
    () => (ratePlansQuery.data?.length ? ratePlansQuery.data : hotel.ratePlans || []),
    [ratePlansQuery.data, hotel.ratePlans]
  );
  const roomPlans = useMemo(() => roomPlansQuery.data || [], [roomPlansQuery.data]);
  const hotelViews = useMemo(
    () =>
      hotelViewsQuery.data?.length
        ? hotelViewsQuery.data.map((v) => ({ id: v.id, name: v.name }))
        : hotel.hotelViews || [],
    [hotelViewsQuery.data, hotel.hotelViews]
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsApp, setWhatsApp] = useState("");
  const [nationality, setNationality] = useState("");
  const [bookingDate, setBookingDate] = useState(minCheckIn);
  const [nightsCount, setNightsCount] = useState(3);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [ratePlanId, setRatePlanId] = useState<number>(0);
  const [roomPlanId, setRoomPlanId] = useState<number>(0);
  const [roomViewId, setRoomViewId] = useState<number>(0);

  useEffect(() => {
    if (ratePlans.length > 0 && !ratePlans.some((p) => p.id === ratePlanId)) {
      setRatePlanId(ratePlans[0].id);
    }
  }, [ratePlans, ratePlanId]);

  useEffect(() => {
    if (roomPlans.length > 0 && !roomPlans.some((p) => p.id === roomPlanId)) {
      setRoomPlanId(roomPlans[0].id);
      setAdults((prev) => Math.max(1, Math.min(prev, roomPlans[0].maxAdultPerson || 6)));
    }
  }, [roomPlans, roomPlanId]);

  useEffect(() => {
    if (hotelViews.length > 0 && !hotelViews.some((v) => v.id === roomViewId)) {
      setRoomViewId(hotelViews[0].id);
    }
  }, [hotelViews, roomViewId]);

  const selectedRoomPlan = roomPlans.find((p) => p.id === roomPlanId);
  const maxAdults = selectedRoomPlan?.maxAdultPerson || 6;
  const createBookingMutation = useCreateHotelBookingMutation();

  const handleRoomPlanChange = (nextId: number) => {
    setRoomPlanId(nextId);
    const found = roomPlans.find((p) => p.id === nextId);
    if (found?.maxAdultPerson) {
      setAdults((prev) => Math.max(1, Math.min(prev, found.maxAdultPerson)));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !whatsApp.trim()) {
      toast.error("Please fill in your name, email, and WhatsApp number.");
      return;
    }
    if (!ratePlanId || !roomPlanId || !roomViewId) {
      toast.error(
        hotelViews.length === 0
          ? "No room views are configured for this hotel yet. Please contact us directly."
          : "Please select a rate plan, room type, and room view."
      );
      return;
    }

    const safeAdults = Math.max(1, Math.min(adults, maxAdults));
    const safeChildren = Math.max(0, children);
    const selectedRatePlanName =
      ratePlans.find((p) => p.id === ratePlanId)?.name || "Standard Rate Plan";
    const selectedViewName = hotelViews.find((v) => v.id === roomViewId)?.name;

    try {
      const created = await createBookingMutation.mutateAsync({
        hotelId: hotel.id,
        name: name.trim(),
        email: email.trim(),
        whatsApp: whatsApp.trim(),
        nationality: nationality.trim() || "International",
        nightsCount: Math.max(1, nightsCount),
        bookingDate: bookingDate
          ? new Date(bookingDate).toISOString()
          : new Date().toISOString(),
        rooms: [
          {
            ratePlanId,
            roomPlanId,
            roomViewId,
            numberOfAdults: safeAdults,
            numberOfChildren: safeChildren,
            numberOfInfants: 0,
          },
        ],
      });

      toast.success("Reservation inquiry sent! Redirecting to confirmation voucher...");
      onSuccessClose?.();

      const params = new URLSearchParams({
        type: "hotel",
        id: String(created?.id || ""),
        hotel: hotel.name,
        location: hotel.location,
        checkIn: bookingDate,
        nights: String(nightsCount),
        rooms: "1",
        adults: String(safeAdults),
        children: String(safeChildren),
        plan: selectedRatePlanName,
        name: name.trim(),
      });

      useBookingReceiptStore.getState().saveReceipt(
        buildHotelReceiptSnapshot({
          id: String(created?.id || ""),
          hotelName: hotel.name,
          location: hotel.location,
          checkInDate: bookingDate,
          nightsCount: Math.max(1, nightsCount),
          fullName: name.trim(),
          email: email.trim(),
          whatsApp: whatsApp.trim(),
          nationality: nationality.trim() || "International",
          rooms: [
            {
              roomIndex: 1,
              ratePlanName: selectedRatePlanName,
              roomPlanName: selectedRoomPlan?.name,
              roomViewName: selectedViewName,
              adults: safeAdults,
              children: safeChildren,
              infants: 0,
            },
          ],
          totalAdults: safeAdults,
          totalChildren: safeChildren,
          totalInfants: 0,
        })
      );

      router.push(`/${locale}/booking-success?${params.toString()}`);
    } catch (err) {
      toast.error(
        extractErrorMessage(
          err,
          "Failed to submit inquiry. Please try again or reach out on WhatsApp."
        )
      );
    }
  };

  return {
    minCheckIn,
    ratePlans,
    roomPlans,
    hotelViews,
    name,
    setName,
    email,
    setEmail,
    whatsApp,
    setWhatsApp,
    nationality,
    setNationality,
    bookingDate,
    setBookingDate,
    nightsCount,
    setNightsCount,
    adults,
    setAdults,
    children,
    setChildren,
    ratePlanId,
    setRatePlanId,
    roomPlanId,
    handleRoomPlanChange,
    roomViewId,
    setRoomViewId,
    maxAdults,
    isPending: createBookingMutation.isPending,
    handleSubmit,
  };
}

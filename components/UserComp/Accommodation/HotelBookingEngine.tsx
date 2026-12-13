"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCreateHotelBookingMutation } from "@/features/hotels/useHotelBookings";
import { useHotelRoomSelection } from "@/features/hotels/useHotelRoomSelection";
import { HotelApiItem } from "@/models/hotel";
import HotelRoomSelectionStep from "./HotelRoomSelectionStep";
import HotelGuestDetailsStep, { GuestDetailsState } from "./HotelGuestDetailsStep";
import HotelReservationSummarySidebar from "./HotelReservationSummarySidebar";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import { buildHotelReceiptSnapshot } from "@/shared/utils/bookingReceiptBuilders";
import { useBookingReceiptStore } from "@/features/bookings/useBookingReceiptStore";

interface HotelBookingEngineProps {
  hotel: HotelApiItem;
}

function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function HotelBookingEngine({ hotel }: HotelBookingEngineProps) {
  const router = useRouter();
  const { locale } = useLocale();
  const backendLang = (locale || "en").toUpperCase();

  const {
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
  } = useHotelRoomSelection(hotel, backendLang);

  const [guestDetails, setGuestDetails] = useState<GuestDetailsState>({
    checkInDate: getTomorrowDateString(),
    nightsCount: 1,
    fullName: "",
    email: "",
    whatsApp: "",
    nationality: "",
  });

  const createBookingMutation = useCreateHotelBookingMutation();

  const handleChangeField = <K extends keyof GuestDetailsState>(
    field: K,
    value: GuestDetailsState[K]
  ) => {
    setGuestDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedRooms.length === 0) {
      toast.error("Please add at least one room before confirming your stay.");
      return;
    }

    if (availableHotelViews.length === 0) {
      toast.error(
        "No room views are configured for this hotel yet. Please contact us to complete your reservation."
      );
      return;
    }

    if (selectedRooms.some((r) => !r.ratePlanId || !r.roomPlanId || !r.roomViewId)) {
      toast.error("Please select a rate plan, room type, and room view for every room.");
      return;
    }

    const tomorrowStr = getTomorrowDateString();
    if (!guestDetails.checkInDate || guestDetails.checkInDate < tomorrowStr) {
      toast.error("Check-in date must be from tomorrow onwards.");
      return;
    }

    if (
      !guestDetails.fullName.trim() ||
      !guestDetails.email.trim() ||
      !guestDetails.whatsApp.trim() ||
      !guestDetails.nationality.trim()
    ) {
      toast.error("Please fill in your name, email, WhatsApp, and nationality.");
      return;
    }

    const totalAdults = selectedRooms.reduce((acc, r) => acc + r.adults, 0);
    const totalChildren = selectedRooms.reduce((acc, r) => acc + r.children, 0);
    const totalInfants = selectedRooms.reduce((acc, r) => acc + r.infants, 0);

    try {
      const created = await createBookingMutation.mutateAsync({
        hotelId: hotel.id,
        name: guestDetails.fullName.trim(),
        email: guestDetails.email.trim(),
        whatsApp: guestDetails.whatsApp.trim(),
        nationality: guestDetails.nationality.trim() || "International",
        nightsCount: Math.max(1, guestDetails.nightsCount),
        bookingDate: new Date(guestDetails.checkInDate).toISOString(),
        rooms: selectedRooms.map((r) => ({
          ratePlanId: r.ratePlanId,
          roomPlanId: r.roomPlanId,
          roomViewId: r.roomViewId,
          numberOfAdults: Math.max(1, r.adults),
          numberOfChildren: Math.max(0, r.children),
          numberOfInfants: Math.max(0, r.infants),
        })),
      });

      toast.success("Reservation confirmed! Redirecting to confirmation voucher...");

      const params = new URLSearchParams({
        type: "hotel",
        id: String(created?.id || ""),
        hotel: hotel.name,
        location: hotel.location,
        checkIn: guestDetails.checkInDate,
        nights: String(guestDetails.nightsCount),
        rooms: String(selectedRooms.length),
        adults: String(totalAdults),
        children: String(totalChildren),
        infants: String(totalInfants),
        plan: selectedRooms[0]?.ratePlanName || "",
        name: guestDetails.fullName.trim(),
      });

      useBookingReceiptStore.getState().saveReceipt(
        buildHotelReceiptSnapshot({
          id: String(created?.id || ""),
          hotelName: hotel.name,
          location: hotel.location,
          checkInDate: guestDetails.checkInDate,
          nightsCount: Math.max(1, guestDetails.nightsCount),
          fullName: guestDetails.fullName.trim(),
          email: guestDetails.email.trim(),
          whatsApp: guestDetails.whatsApp.trim(),
          nationality: guestDetails.nationality.trim() || "International",
          rooms: selectedRooms.map((r, idx) => ({
            roomIndex: idx + 1,
            ratePlanName: r.ratePlanName || "Standard Rate Plan",
            roomPlanName: r.roomPlanName || undefined,
            roomViewName: r.roomViewName || undefined,
            adults: Math.max(1, r.adults),
            children: Math.max(0, r.children),
            infants: Math.max(0, r.infants),
          })),
          totalAdults: Math.max(1, totalAdults),
          totalChildren: Math.max(0, totalChildren),
          totalInfants: Math.max(0, totalInfants),
        })
      );

      router.push(`/${locale}/booking-success?${params.toString()}`);
    } catch (err) {
      toast.error(
        extractErrorMessage(
          err,
          "Failed to submit reservation. Please verify your details or contact us."
        )
      );
    }
  };

  return (
    <div
      id="booking-section"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-6 relative"
    >
      <div className="lg:col-span-8 space-y-8">
        <HotelRoomSelectionStep
          availableRatePlans={availableRatePlans}
          availableRoomPlans={availableRoomPlans}
          availableHotelViews={availableHotelViews}
          selectedRooms={selectedRooms}
          onAddRoom={handleAddRoom}
          onRemoveRoom={handleRemoveRoom}
          onUpdateOccupancy={handleUpdateOccupancy}
          onUpdateRatePlan={handleUpdateRatePlan}
          onUpdateRoomPlan={handleUpdateRoomPlan}
          onUpdateRoomView={handleUpdateRoomView}
        />

        <HotelGuestDetailsStep
          details={guestDetails}
          isSubmitting={createBookingMutation.isPending}
          canSubmit={selectedRooms.length > 0 && availableHotelViews.length > 0}
          onChangeField={handleChangeField}
          onSubmit={handleSubmit}
        />
      </div>

      <div className="lg:col-span-4 relative h-full">
        <HotelReservationSummarySidebar
          hotel={hotel}
          selectedRooms={selectedRooms}
          guestDetails={guestDetails}
        />
      </div>
    </div>
  );
}

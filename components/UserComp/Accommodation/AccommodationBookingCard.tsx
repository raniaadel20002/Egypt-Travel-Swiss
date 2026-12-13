"use client";

import { HotelApiItem } from "@/models/hotel";
import HotelQuickBookingForm from "./HotelQuickBookingForm";

interface AccommodationBookingCardProps {
  hotel: HotelApiItem;
}

export default function AccommodationBookingCard({
  hotel,
}: AccommodationBookingCardProps) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#013E51]/10 sticky top-24">
      <div className="mb-5 pb-5 border-b border-slate-100">
        <span className="block font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-widest text-[#E8B34A] mb-1">
          Reserve Your Stay
        </span>
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#013E51]">
          Reserve Your Stay
        </h3>
        <p className="font-[family-name:var(--font-lato)] text-xs text-[#888888] mt-1">
          Best rates guaranteed directly with Egypt Travel Swiss Concierge.
        </p>
      </div>

      <HotelQuickBookingForm
        hotel={hotel}
        submitLabel="Send Reservation Request"
      />
    </div>
  );
}

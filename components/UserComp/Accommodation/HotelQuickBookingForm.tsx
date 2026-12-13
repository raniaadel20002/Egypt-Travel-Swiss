"use client";

import { FiCalendar, FiUsers, FiCheck } from "react-icons/fi";
import { HotelApiItem } from "@/models/hotel";
import { useHotelQuickBooking } from "@/features/hotels/useHotelQuickBooking";

interface HotelQuickBookingFormProps {
  hotel: HotelApiItem;
  submitLabel?: string;
  onSuccessClose?: () => void;
}

export default function HotelQuickBookingForm({
  hotel,
  submitLabel = "Send Reservation Request",
  onSuccessClose,
}: HotelQuickBookingFormProps) {
  const f = useHotelQuickBooking(hotel, onSuccessClose);

  return (
    <form onSubmit={f.handleSubmit} className="space-y-3.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={f.name}
            onChange={(e) => f.setName(e.target.value)}
            placeholder="Jane Doe"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={f.email}
            onChange={(e) => f.setEmail(e.target.value)}
            placeholder="jane@example.com"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={f.whatsApp}
            onChange={(e) => f.setWhatsApp(e.target.value)}
            placeholder="+41 79 123"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Nationality
          </label>
          <input
            type="text"
            value={f.nationality}
            onChange={(e) => f.setNationality(e.target.value)}
            placeholder="Country"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
          Rate Plan *
        </label>
        <select
          value={f.ratePlanId || ""}
          onChange={(e) => f.setRatePlanId(Number(e.target.value))}
          disabled={f.ratePlans.length === 0}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-hidden focus:border-[#013E51]"
        >
          {f.ratePlans.length === 0 ? (
            <option value="">No rate plans available</option>
          ) : (
            f.ratePlans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))
          )}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Room Type *
          </label>
          <select
            value={f.roomPlanId || ""}
            onChange={(e) => f.handleRoomPlanChange(Number(e.target.value))}
            disabled={f.roomPlans.length === 0}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-hidden focus:border-[#013E51]"
          >
            {f.roomPlans.length === 0 ? (
              <option value="">Loading...</option>
            ) : (
              f.roomPlans.map((rp) => (
                <option key={rp.id} value={rp.id}>
                  {rp.name} (Max {rp.maxAdultPerson})
                </option>
              ))
            )}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Room View *
          </label>
          <select
            value={f.roomViewId || ""}
            onChange={(e) => f.setRoomViewId(Number(e.target.value))}
            disabled={f.hotelViews.length === 0}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-hidden focus:border-[#013E51]"
          >
            {f.hotelViews.length === 0 ? (
              <option value="">No views set</option>
            ) : (
              f.hotelViews.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1 flex items-center gap-1">
            <FiCalendar className="w-3 h-3 text-[#E8B34A]" />
            Check-in
          </label>
          <input
            type="date"
            min={f.minCheckIn}
            value={f.bookingDate}
            onChange={(e) => f.setBookingDate(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Nights
          </label>
          <input
            type="number"
            min={1}
            max={30}
            value={f.nightsCount}
            onChange={(e) => f.setNightsCount(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1 flex items-center gap-1">
            <FiUsers className="w-3 h-3 text-[#E8B34A]" />
            Adults (Max {f.maxAdults})
          </label>
          <input
            type="number"
            min={1}
            max={f.maxAdults}
            value={f.adults}
            onChange={(e) => f.setAdults(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#013E51] uppercase mb-1">
            Children
          </label>
          <input
            type="number"
            min={0}
            max={10}
            value={f.children}
            onChange={(e) => f.setChildren(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-[#013E51]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={f.isPending}
        className="w-full bg-[#013E51] hover:bg-[#E8B34A] hover:text-[#013E51] text-white font-[family-name:var(--font-lato)] font-bold text-xs sm:text-sm uppercase tracking-wider py-3.5 rounded-xl transition-all duration-200 text-center cursor-pointer shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
      >
        {f.isPending ? (
          <span>Sending Request...</span>
        ) : (
          <>
            <FiCheck className="w-4 h-4" />
            <span>{submitLabel}</span>
          </>
        )}
      </button>
    </form>
  );
}

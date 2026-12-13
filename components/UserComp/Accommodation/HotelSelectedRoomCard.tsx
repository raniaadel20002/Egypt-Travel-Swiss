"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiTrash2, FiPlus, FiMinus } from "react-icons/fi";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleApiItem,
  RoomPlanApiItem,
} from "@/models/hotel";
import { useLocale } from "@/shared/providers/LocaleProvider";
import type { SelectedRoomItem } from "./HotelRoomSelectionStep";

interface HotelSelectedRoomCardProps {
  room: SelectedRoomItem;
  index: number;
  availableRatePlans: HotelRatePlanApiItem[];
  availableRoomPlans: RoomPlanApiItem[];
  availableHotelViews: HotelViewSimpleApiItem[];
  onRemoveRoom: (roomId: string) => void;
  onUpdateOccupancy: (
    roomId: string,
    field: "adults" | "children" | "infants",
    delta: number
  ) => void;
  onUpdateRatePlan: (roomId: string, newPlanId: number) => void;
  onUpdateRoomPlan: (roomId: string, newRoomPlanId: number) => void;
  onUpdateRoomView: (roomId: string, newRoomViewId: number) => void;
}

export default function HotelSelectedRoomCard({
  room,
  index,
  availableRatePlans,
  availableRoomPlans,
  availableHotelViews,
  onRemoveRoom,
  onUpdateOccupancy,
  onUpdateRatePlan,
  onUpdateRoomPlan,
  onUpdateRoomView,
}: HotelSelectedRoomCardProps) {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const b = dictionary.accommodation.detail.booking;

  const maxAdults = room.maxAdultPerson > 0 ? room.maxAdultPerson : 6;
  const currentRoomPlan = availableRoomPlans.find((p) => p.id === room.roomPlanId);

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 8 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      className="p-5 rounded-2xl bg-white border border-[#013E51]/15 shadow-xs space-y-4"
    >
      {/* Room Header & Rate Plan Picker */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5 flex-1">
          <span className="px-2.5 py-1 rounded-md bg-[#013E51] text-white text-xs font-bold uppercase tracking-wider shrink-0">
            {b.roomPrefix}
            {index + 1}
          </span>
          <select
            value={room.ratePlanId}
            onChange={(e) => onUpdateRatePlan(room.id, Number(e.target.value))}
            aria-label={`Select rate plan for ${b.roomPrefix}${index + 1}`}
            className="w-full max-w-sm px-3 py-1.5 rounded-lg border border-slate-200 text-xs sm:text-sm font-semibold text-[#013E51] bg-slate-50 focus:outline-hidden focus:border-[#013E51]"
          >
            {availableRatePlans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onRemoveRoom(room.id)}
          aria-label={`Remove ${b.roomPrefix}${index + 1}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 transition-colors self-end sm:self-center cursor-pointer"
        >
          <FiTrash2 className="w-3.5 h-3.5" />
          <span>{b.remove}</span>
        </button>
      </div>

      {/* Room Plan & Room View Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-[#013E51] uppercase tracking-wider">
            Room Type *
          </label>
          <select
            value={room.roomPlanId || ""}
            onChange={(e) => onUpdateRoomPlan(room.id, Number(e.target.value))}
            aria-label={`Select room type for ${b.roomPrefix}${index + 1}`}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-[#013E51] bg-slate-50 focus:outline-hidden focus:border-[#013E51]"
          >
            {availableRoomPlans.length === 0 ? (
              <option value="">Loading room types...</option>
            ) : (
              availableRoomPlans.map((rp) => (
                <option key={rp.id} value={rp.id}>
                  {rp.name} (Max {rp.maxAdultPerson}{" "}
                  {rp.maxAdultPerson === 1 ? "adult" : "adults"})
                </option>
              ))
            )}
          </select>
          {currentRoomPlan?.description && (
            <p className="text-[11px] text-[#6b7280] leading-snug">
              {currentRoomPlan.description}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-[11px] font-bold text-[#013E51] uppercase tracking-wider">
            Room View *
          </label>
          <select
            value={room.roomViewId || ""}
            onChange={(e) => onUpdateRoomView(room.id, Number(e.target.value))}
            disabled={availableHotelViews.length === 0}
            aria-label={`Select room view for ${b.roomPrefix}${index + 1}`}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-[#013E51] bg-slate-50 focus:outline-hidden focus:border-[#013E51] disabled:opacity-60"
          >
            {availableHotelViews.length === 0 ? (
              <option value="">No views configured for this hotel</option>
            ) : (
              availableHotelViews.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {/* 3 Steppers: Adults, Children, Infants */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-center space-y-1.5">
          <span className="block text-[11px] font-semibold text-[#888888] uppercase tracking-wider">
            {b.adult} (Max {maxAdults})
          </span>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "adults", -1)}
              disabled={room.adults <= 1}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiMinus className="w-3 h-3" />
            </button>
            <span className="font-bold text-sm text-[#013E51] w-4">
              {room.adults}
            </span>
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "adults", 1)}
              disabled={room.adults >= maxAdults}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiPlus className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-center space-y-1.5">
          <span className="block text-[11px] font-semibold text-[#888888] uppercase tracking-wider">
            {b.children}
          </span>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "children", -1)}
              disabled={room.children <= 0}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiMinus className="w-3 h-3" />
            </button>
            <span className="font-bold text-sm text-[#013E51] w-4">
              {room.children}
            </span>
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "children", 1)}
              disabled={room.children >= 4}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiPlus className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-center space-y-1.5">
          <span className="block text-[11px] font-semibold text-[#888888] uppercase tracking-wider">
            {b.infants}
          </span>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "infants", -1)}
              disabled={room.infants <= 0}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiMinus className="w-3 h-3" />
            </button>
            <span className="font-bold text-sm text-[#013E51] w-4">
              {room.infants}
            </span>
            <button
              type="button"
              onClick={() => onUpdateOccupancy(room.id, "infants", 1)}
              disabled={room.infants >= 3}
              className="w-7 h-7 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[#013E51] hover:bg-slate-100 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <FiPlus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

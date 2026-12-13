import { FiTrash2 } from "react-icons/fi";
import {
  HotelRatePlanApiItem,
  HotelViewSimpleApiItem,
  RoomPlanApiItem,
} from "@/models/hotel";

export interface HotelRoomFormState {
  ratePlanId: number;
  roomPlanId: number;
  roomViewId: number;
  adults: number;
  children: number;
  infants: number;
}

interface HotelBookingRoomRowProps {
  index: number;
  room: HotelRoomFormState;
  ratePlans: HotelRatePlanApiItem[];
  roomPlans: RoomPlanApiItem[];
  hotelViews: HotelViewSimpleApiItem[];
  canRemove: boolean;
  onRemove: (index: number) => void;
  onChange: (
    index: number,
    field: keyof HotelRoomFormState,
    value: number
  ) => void;
}

export default function HotelBookingRoomRow({
  index,
  room,
  ratePlans,
  roomPlans,
  hotelViews,
  canRemove,
  onRemove,
  onChange,
}: HotelBookingRoomRowProps) {
  const selectedRoomPlan = roomPlans.find((p) => p.id === room.roomPlanId);
  const maxAdults = selectedRoomPlan?.maxAdultPerson || 10;

  return (
    <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3 relative font-[family-name:var(--font-lato)]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-gray-500 uppercase">
          Room #{index + 1}
        </span>
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
          >
            <FiTrash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div>
        <label className="block text-xs text-gray-500 mb-1">
          Rate Plan *
        </label>
        <select
          required
          value={room.ratePlanId || ""}
          onChange={(e) => onChange(index, "ratePlanId", Number(e.target.value))}
          className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white cursor-pointer"
        >
          <option value="">
            {ratePlans.length > 0
              ? "Choose a rate plan..."
              : "No rate plans available for this hotel"}
          </option>
          {ratePlans.map((rp) => (
            <option key={rp.id} value={rp.id}>
              {rp.name} {rp.description ? `- ${rp.description}` : ""}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs text-gray-500 mb-1">
            Room Plan *
          </label>
          <select
            required
            value={room.roomPlanId || ""}
            onChange={(e) => onChange(index, "roomPlanId", Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white cursor-pointer"
          >
            <option value="">
              {roomPlans.length > 0 ? "Choose room type..." : "No room plans"}
            </option>
            {roomPlans.map((rp) => (
              <option key={rp.id} value={rp.id}>
                {rp.name} (Max {rp.maxAdultPerson})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">
            Room View *
          </label>
          <select
            required
            value={room.roomViewId || ""}
            onChange={(e) => onChange(index, "roomViewId", Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white cursor-pointer"
          >
            <option value="">
              {hotelViews.length > 0
                ? "Choose room view..."
                : "No views configured for this hotel"}
            </option>
            {hotelViews.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div>
          <label className="block text-[11px] text-gray-500 mb-1">
            Adults * (Max {maxAdults})
          </label>
          <input
            type="number"
            min={1}
            max={maxAdults}
            required
            value={room.adults}
            onChange={(e) =>
              onChange(
                index,
                "adults",
                Math.max(1, Math.min(maxAdults, Number(e.target.value) || 1))
              )
            }
            className="w-full px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white"
          />
        </div>

        <div>
          <label className="block text-[11px] text-gray-500 mb-1">
            Children
          </label>
          <input
            type="number"
            min={0}
            value={room.children}
            onChange={(e) =>
              onChange(index, "children", Math.max(0, Number(e.target.value) || 0))
            }
            className="w-full px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white"
          />
        </div>

        <div>
          <label className="block text-[11px] text-gray-500 mb-1">
            Infants
          </label>
          <input
            type="number"
            min={0}
            value={room.infants}
            onChange={(e) =>
              onChange(index, "infants", Math.max(0, Number(e.target.value) || 0))
            }
            className="w-full px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs text-[#013E51] bg-white"
          />
        </div>
      </div>
    </div>
  );
}

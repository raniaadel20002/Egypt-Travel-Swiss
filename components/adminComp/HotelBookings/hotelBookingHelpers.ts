import {
  HotelBookingApiItem,
  HotelBookingRoomApiItem,
  HotelBookingStatusEnum,
} from "@/models/hotelBooking";

export function getTomorrowDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getRoomGuestCounts(room: HotelBookingRoomApiItem) {
  return {
    adults: room.numberOfAdults ?? room.adults ?? 0,
    children: room.numberOfChildren ?? room.children ?? 0,
    infants: room.numberOfInfants ?? room.infants ?? 0,
  };
}

export function getBookingGuestTotals(booking: HotelBookingApiItem) {
  if (booking.rooms && booking.rooms.length > 0) {
    return booking.rooms.reduce(
      (acc, room) => {
        const counts = getRoomGuestCounts(room);
        return {
          adults: acc.adults + counts.adults,
          children: acc.children + counts.children,
          infants: acc.infants + counts.infants,
        };
      },
      { adults: 0, children: 0, infants: 0 }
    );
  }
  return {
    adults: booking.adults ?? 0,
    children: booking.children ?? 0,
    infants: booking.infants ?? 0,
  };
}

export function parseHotelBookingStatus(
  status: unknown
): HotelBookingStatusEnum {
  if (typeof status === "number") {
    return status in HotelBookingStatusEnum
      ? (status as HotelBookingStatusEnum)
      : HotelBookingStatusEnum.Pending;
  }
  if (typeof status === "string") {
    const s = status.trim().toLowerCase();
    if (s === "0" || s === "pending") return HotelBookingStatusEnum.Pending;
    if (s === "1" || s === "confirmed") return HotelBookingStatusEnum.Confirmed;
    if (s === "2" || s === "finished" || s === "completed") {
      return HotelBookingStatusEnum.Finished;
    }
    if (s === "3" || s === "cancelled" || s === "canceled") {
      return HotelBookingStatusEnum.Cancelled;
    }
    const num = Number(status);
    if (!isNaN(num) && num in HotelBookingStatusEnum) {
      return num as HotelBookingStatusEnum;
    }
  }
  return HotelBookingStatusEnum.Pending;
}

export function getHotelBookingStatusLabel(status: unknown): string {
  const parsed = parseHotelBookingStatus(status);
  switch (parsed) {
    case HotelBookingStatusEnum.Pending:
      return "Pending";
    case HotelBookingStatusEnum.Confirmed:
      return "Confirmed";
    case HotelBookingStatusEnum.Finished:
      return "Finished";
    case HotelBookingStatusEnum.Cancelled:
      return "Cancelled";
  }
}

export function validateAdminBookingRooms(
  rooms: {
    ratePlanId: number;
    roomPlanId: number;
    roomViewId: number;
    adults: number;
    children: number;
    infants: number;
  }[]
) {
  const validRooms = [];
  for (let i = 0; i < rooms.length; i++) {
    const r = rooms[i];
    if (!r.ratePlanId) return { error: `Please select a rate plan for Room #${i + 1}.` };
    if (!r.roomPlanId) return { error: `Please select a room plan for Room #${i + 1}.` };
    if (!r.roomViewId) return { error: `Please select a room view for Room #${i + 1}.` };
    validRooms.push({
      ratePlanId: Number(r.ratePlanId),
      roomPlanId: Number(r.roomPlanId),
      roomViewId: Number(r.roomViewId),
      numberOfAdults: Math.max(1, Number(r.adults) || 1),
      numberOfChildren: Math.max(0, Number(r.children) || 0),
      numberOfInfants: Math.max(0, Number(r.infants) || 0),
    });
  }
  return { validRooms };
}

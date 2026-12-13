import {
  DivingBookingReceipt,
  DivingReceiptCourseItem,
  FlightBookingReceipt,
  HotelBookingReceipt,
  HotelReceiptRoomItem,
  TripBookingReceipt,
} from "@/models/bookingReceipt";
import { CartPricingSummary, CartTripItem } from "@/models/cart";
import {
  BaggageTypeEnum,
  CreateFlightPassengerPayload,
  FlightBookingTypeEnum,
  FlightTripTypeEnum,
  PassengerTypeEnum,
} from "@/models/flightBooking";
import { calculateTripItemSubtotal } from "@/shared/utils/cartPricing";

function formatPassengerType(type: PassengerTypeEnum | number): string {
  if (type === PassengerTypeEnum.Child) return "Child";
  if (type === PassengerTypeEnum.Infant) return "Infant";
  return "Adult";
}

function formatBaggageType(type: BaggageTypeEnum | number): string {
  switch (type) {
    case BaggageTypeEnum.PersonalItem:
      return "Personal Item";
    case BaggageTypeEnum.CheckedBaggage:
      return "Checked Bag";
    case BaggageTypeEnum.SpecialBaggage:
      return "Special Baggage";
    default:
      return "Carry-On";
  }
}

function formatDirection(type: FlightBookingTypeEnum | number): string {
  if (type === FlightBookingTypeEnum.EgyptToCountry) return "Egypt to International";
  if (type === FlightBookingTypeEnum.Local) return "Domestic (Within Egypt)";
  return "International to Egypt";
}

export function buildTripReceiptSnapshot(params: {
  id: string;
  bookingRef?: string;
  guestName: string;
  email: string;
  phone: string;
  nationality: string;
  hotelName: string;
  roomNo: string;
  promoCode?: string;
  items: CartTripItem[];
  summary: CartPricingSummary;
}): TripBookingReceipt {
  const { items, summary } = params;
  return {
    type: "trip",
    id: params.id,
    bookingRef: params.bookingRef || `#${params.id}`,
    issuedAt: new Date().toISOString(),
    status: summary.hasOnContactTrip ? "Inquiry Registered" : "Confirmed",
    customer: {
      fullName: params.guestName,
      email: params.email,
      phone: params.phone,
      nationality: params.nationality,
      hotelName: params.hotelName,
      roomNo: params.roomNo,
    },
    items: items.map((item) => ({
      tripName: item.name,
      categoryLabel: item.categoryLabel,
      leaveDate: item.leaveDate,
      noAdult: item.noAdult,
      noChild: item.noChild,
      noInf: item.noInf,
      selectedServices: item.selectedServices?.map((s) => s.name) || [],
      transferVehicleName: item.transferVehicleName,
      transferPrice: item.transferPrice,
      subtotal: calculateTripItemSubtotal(item),
    })),
    totalTravelers: summary.totalTravelers,
    payment: {
      subtotal: summary.subtotal,
      discountAmount: summary.discountAmount,
      promoCode: params.promoCode,
      totalAmount: summary.finalTotal,
      currency: "EUR",
      onContact: summary.hasOnContactTrip,
      paymentStatus: summary.hasOnContactTrip ? "On Contact" : "Pending",
    },
  };
}

export function buildHotelReceiptSnapshot(params: {
  id: string;
  hotelName: string;
  location: string;
  checkInDate: string;
  nightsCount: number;
  fullName: string;
  email: string;
  whatsApp: string;
  nationality?: string;
  rooms: HotelReceiptRoomItem[];
  totalAdults: number;
  totalChildren: number;
  totalInfants: number;
}): HotelBookingReceipt {
  return {
    type: "hotel",
    id: params.id,
    bookingRef: params.id ? `HTL-${params.id}` : undefined,
    issuedAt: new Date().toISOString(),
    status: "Reservation Inquiry Registered",
    customer: {
      fullName: params.fullName,
      email: params.email,
      phone: params.whatsApp,
      nationality: params.nationality || "International",
    },
    hotelName: params.hotelName,
    location: params.location,
    checkInDate: params.checkInDate,
    nightsCount: params.nightsCount,
    rooms: params.rooms,
    totalAdults: params.totalAdults,
    totalChildren: params.totalChildren,
    totalInfants: params.totalInfants,
  };
}

export function buildFlightReceiptSnapshot(params: {
  id: string;
  bookingType: FlightBookingTypeEnum;
  tripType: FlightTripTypeEnum;
  departureAirport: string;
  arrivalAirport: string;
  departureDate: string;
  departureTime?: string;
  returnDepartureAirport?: string;
  returnArrivalAirport?: string;
  returnDate?: string;
  returnTime?: string;
  transferService: boolean;
  hotelDropoff?: string;
  passengers: CreateFlightPassengerPayload[];
  email: string;
  phone: string;
  specialRequests?: string;
}): FlightBookingReceipt {
  const isRoundTrip = params.tripType === FlightTripTypeEnum.RoundTrip;
  const leadName = params.passengers[0]?.fullName?.trim() || "Lead Passenger";

  return {
    type: "flight",
    id: params.id,
    bookingRef: params.id ? `FLT-${params.id}` : undefined,
    issuedAt: new Date().toISOString(),
    status: "Flight Inquiry Registered",
    customer: {
      fullName: leadName,
      email: params.email.trim(),
      phone: params.phone.trim(),
    },
    bookingDirection: formatDirection(params.bookingType),
    tripType: isRoundTrip ? "Round-Trip" : "One-Way",
    departureAirport: params.departureAirport.trim(),
    arrivalAirport: params.arrivalAirport.trim(),
    departureDate: params.departureDate,
    departureTime: params.departureTime,
    returnDepartureAirport: isRoundTrip
      ? (params.returnDepartureAirport || params.arrivalAirport).trim()
      : undefined,
    returnArrivalAirport: isRoundTrip
      ? (params.returnArrivalAirport || params.departureAirport).trim()
      : undefined,
    returnDate: isRoundTrip ? params.returnDate : undefined,
    returnTime: isRoundTrip ? params.returnTime : undefined,
    transferIncluded: params.transferService,
    hotelDropoff: params.transferService ? params.hotelDropoff?.trim() : undefined,
    passengersCount: params.passengers.length,
    passengers: params.passengers.map((p) => ({
      fullName: p.fullName.trim(),
      passportNumber: p.passportNumber.trim(),
      passengerType: formatPassengerType(p.passengerType),
      baggageSummary:
        p.baggages && p.baggages.length > 0
          ? p.baggages
              .map(
                (b) =>
                  `${b.quantity}x ${formatBaggageType(b.baggageType)} (${b.weightPerItem}kg)`
              )
              .join(", ")
          : "Standard",
    })),
    notes: params.specialRequests?.trim() || undefined,
  };
}

export function buildDivingReceiptSnapshot(params: {
  id: string;
  bookingRef?: string;
  fullName: string;
  email: string;
  phone: string;
  hotelName: string;
  roomNo: string;
  items: DivingReceiptCourseItem[];
  totalPrice: number;
  depositAmount: number;
  remainingAmount: number;
  currency: string;
  status: string;
}): DivingBookingReceipt {
  return {
    type: "diving",
    id: params.id,
    bookingRef: params.bookingRef || params.id,
    issuedAt: new Date().toISOString(),
    status: params.status || "Pending",
    customer: {
      fullName: params.fullName,
      email: params.email,
      phone: params.phone,
      hotelName: params.hotelName,
      roomNo: params.roomNo,
    },
    items: params.items,
    payment: {
      totalAmount: params.totalPrice,
      depositPaid: params.depositAmount,
      remainingAmount: params.remainingAmount,
      currency: params.currency || "EUR",
      paymentStatus: "Pending",
    },
  };
}

export type BookingReceiptType = "trip" | "hotel" | "flight" | "diving";

export interface ReceiptCustomerInfo {
  fullName: string;
  email?: string;
  phone?: string;
  nationality?: string;
  hotelName?: string;
  roomNo?: string;
}

export interface ReceiptPaymentInfo {
  subtotal?: number;
  discountAmount?: number;
  promoCode?: string;
  totalAmount: number;
  depositPaid?: number;
  remainingAmount?: number;
  currency: string;
  paymentStatus?: string;
  captureId?: string;
  onContact?: boolean;
}

export interface TripReceiptLineItem {
  tripName: string;
  categoryLabel?: string;
  leaveDate: string;
  noAdult: number;
  noChild: number;
  noInf: number;
  selectedServices?: string[];
  transferVehicleName?: string;
  transferPrice?: number;
  subtotal: number;
}

export interface HotelReceiptRoomItem {
  roomIndex: number;
  ratePlanName: string;
  roomPlanName?: string;
  roomViewName?: string;
  adults: number;
  children: number;
  infants: number;
}

export interface FlightReceiptPassengerItem {
  fullName: string;
  passportNumber: string;
  passengerType: string;
  baggageSummary: string;
}

export interface DivingReceiptCourseItem {
  courseName: string;
  bookingDate: string;
  numberOfParticipants: number;
  unitPrice: number;
  totalPrice: number;
}

interface BaseBookingReceipt {
  id: string;
  bookingRef?: string;
  issuedAt: string;
  status: string;
  customer: ReceiptCustomerInfo;
  payment?: ReceiptPaymentInfo;
  notes?: string;
}

export interface TripBookingReceipt extends BaseBookingReceipt {
  type: "trip";
  items: TripReceiptLineItem[];
  totalTravelers: number;
}

export interface HotelBookingReceipt extends BaseBookingReceipt {
  type: "hotel";
  hotelName: string;
  location: string;
  checkInDate: string;
  nightsCount: number;
  rooms: HotelReceiptRoomItem[];
  totalAdults: number;
  totalChildren: number;
  totalInfants: number;
}

export interface FlightBookingReceipt extends BaseBookingReceipt {
  type: "flight";
  bookingDirection: string;
  tripType: "One-Way" | "Round-Trip";
  departureAirport: string;
  arrivalAirport: string;
  departureDate: string;
  departureTime?: string;
  returnDepartureAirport?: string;
  returnArrivalAirport?: string;
  returnDate?: string;
  returnTime?: string;
  transferIncluded: boolean;
  hotelDropoff?: string;
  passengers: FlightReceiptPassengerItem[];
  passengersCount: number;
}

export interface DivingBookingReceipt extends BaseBookingReceipt {
  type: "diving";
  items: DivingReceiptCourseItem[];
}

export type BookingReceiptData =
  | TripBookingReceipt
  | HotelBookingReceipt
  | FlightBookingReceipt
  | DivingBookingReceipt;

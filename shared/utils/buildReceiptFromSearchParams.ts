import {
  BookingReceiptData,
  DivingReceiptCourseItem,
} from "@/models/bookingReceipt";

export interface SearchParamsLike {
  get: (key: string) => string | null;
}

export function buildReceiptFromSearchParams(
  params: SearchParamsLike
): BookingReceiptData | null {
  const type = (params.get("type") || "").toLowerCase();
  const id = params.get("id") || params.get("divingId") || "";
  const name = params.get("name") || params.get("divingName") || "";
  const issuedAt = new Date().toISOString();

  if (type === "trip") {
    const title = params.get("title") || "Excursion";
    const fullTotal = Number(params.get("fullTotal") || params.get("total") || 0);
    const deposit = Number(params.get("depositPaid") || params.get("paidAmount") || 0);
    const remaining = Number(params.get("remainingAmount") || 0);
    const onContact = params.get("onContact") === "1";
    const paymentStatus = params.get("paymentStatus") || (onContact ? "On Contact" : "Registered");
    const travelers = Number(params.get("travelers") || 1);

    return {
      type: "trip",
      id,
      bookingRef: params.get("bookingRef") || (id ? `#${id}` : undefined),
      issuedAt,
      status: paymentStatus === "Paid" ? "Confirmed" : "Registered",
      customer: {
        fullName: name || "Valued Guest",
        email: params.get("email") || undefined,
        phone: params.get("phone") || undefined,
        hotelName: params.get("pickup") || undefined,
      },
      items: [
        {
          tripName: title,
          categoryLabel: params.get("isPrivate") === "true" ? "Private" : "Group",
          leaveDate: params.get("travelDate") || "",
          noAdult: travelers,
          noChild: 0,
          noInf: 0,
          subtotal: fullTotal,
        },
      ],
      totalTravelers: travelers,
      payment: {
        totalAmount: fullTotal,
        depositPaid: deposit > 0 ? deposit : undefined,
        remainingAmount: remaining > 0 ? remaining : undefined,
        currency: params.get("paidCurrency") || "EUR",
        paymentStatus,
        captureId: params.get("captureId") || undefined,
        onContact,
      },
    };
  }

  if (type === "hotel") {
    const roomsCount = Math.max(1, Number(params.get("rooms") || 1));
    const adults = Number(params.get("adults") || 1);
    const children = Number(params.get("children") || 0);
    const infants = Number(params.get("infants") || 0);
    const plan = params.get("plan") || "Standard Rate Plan";

    return {
      type: "hotel",
      id,
      bookingRef: id ? `HTL-${id}` : undefined,
      issuedAt,
      status: "Reservation Inquiry Registered",
      customer: {
        fullName: name || "Valued Guest",
        email: params.get("email") || undefined,
        phone: params.get("phone") || undefined,
      },
      hotelName: params.get("hotel") || "Egypt Resort",
      location: params.get("location") || "Egypt",
      checkInDate: params.get("checkIn") || "",
      nightsCount: Math.max(1, Number(params.get("nights") || 1)),
      rooms: Array.from({ length: roomsCount }).map((_, idx) => ({
        roomIndex: idx + 1,
        ratePlanName: plan,
        adults: idx === 0 ? adults : 0,
        children: idx === 0 ? children : 0,
        infants: idx === 0 ? infants : 0,
      })),
      totalAdults: adults,
      totalChildren: children,
      totalInfants: infants,
    };
  }

  if (type === "flight") {
    const returnDate = params.get("returnDate") || "";
    const passengersCount = Math.max(1, Number(params.get("passengers") || 1));

    return {
      type: "flight",
      id,
      bookingRef: id ? `FLT-${id}` : undefined,
      issuedAt,
      status: "Flight Inquiry Registered",
      customer: {
        fullName: name || "Lead Passenger",
        email: params.get("email") || undefined,
        phone: params.get("phone") || undefined,
      },
      bookingDirection: "Flight Inquiry",
      tripType: returnDate ? "Round-Trip" : "One-Way",
      departureAirport: params.get("from") || "",
      arrivalAirport: params.get("to") || "",
      departureDate: params.get("date") || "",
      returnDate: returnDate || undefined,
      transferIncluded: false,
      passengersCount,
      passengers: name
        ? [
            {
              fullName: name,
              passportNumber: "On File",
              passengerType: "Adult",
              baggageSummary: "Standard",
            },
          ]
        : [],
    };
  }

  if (type === "diving") {
    let items: DivingReceiptCourseItem[] = [];
    try {
      const parsed = JSON.parse(params.get("divingItems") || "[]");
      if (Array.isArray(parsed)) items = parsed;
    } catch {
      items = [];
    }

    const total = Number(params.get("divingTotal") || params.get("fullTotal") || 0);
    const deposit = Number(
      params.get("divingDeposit") || params.get("depositPaid") || params.get("paidAmount") || 0
    );
    const remaining = Number(
      params.get("divingRemaining") || params.get("remainingAmount") || Math.max(0, total - deposit)
    );

    return {
      type: "diving",
      id,
      bookingRef: params.get("bookingRef") || id,
      issuedAt,
      status: params.get("divingStatus") || "Confirmed",
      customer: {
        fullName: name || "Valued Diver",
        email: params.get("divingEmail") || undefined,
        phone: params.get("divingPhone") || undefined,
        hotelName: params.get("divingHotel") || undefined,
        roomNo: params.get("roomNo") || undefined,
      },
      items,
      payment: {
        totalAmount: total,
        depositPaid: deposit,
        remainingAmount: remaining,
        currency: params.get("divingCurrency") || params.get("paidCurrency") || "EUR",
        paymentStatus: params.get("paymentStatus") || params.get("divingPaymentStatus") || "Pending",
        captureId: params.get("captureId") || undefined,
      },
    };
  }

  return null;
}

export function mergeReceiptWithUrlPaymentParams(
  stored: BookingReceiptData,
  params: SearchParamsLike
): BookingReceiptData {
  const paymentStatus = params.get("paymentStatus");
  const captureId = params.get("captureId");
  const bookingRef = params.get("bookingRef");
  const depositPaid = Number(params.get("depositPaid") || params.get("paidAmount") || 0);
  const fullTotal = Number(params.get("fullTotal") || params.get("total") || 0);
  const remaining = Number(params.get("remainingAmount") || 0);
  const currency = params.get("paidCurrency");

  if (!paymentStatus && !captureId && !bookingRef) return stored;

  return {
    ...stored,
    bookingRef: bookingRef || stored.bookingRef,
    status: paymentStatus === "Paid" ? "Confirmed" : stored.status,
    payment: stored.payment
      ? {
          ...stored.payment,
          totalAmount: fullTotal > 0 ? fullTotal : stored.payment.totalAmount,
          depositPaid: depositPaid > 0 ? depositPaid : stored.payment.depositPaid,
          remainingAmount:
            remaining > 0 || paymentStatus === "Paid"
              ? remaining
              : stored.payment.remainingAmount,
          currency: currency || stored.payment.currency,
          paymentStatus: paymentStatus || stored.payment.paymentStatus,
          captureId: captureId || stored.payment.captureId,
        }
      : undefined,
  };
}

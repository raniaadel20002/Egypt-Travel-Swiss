import {
  DivingBookingReceipt,
  FlightBookingReceipt,
  HotelBookingReceipt,
  TripBookingReceipt,
} from "@/models/bookingReceipt";
import {
  computeCheckOutDate,
  formatDateDisplay,
  formatGuestsBreakdown,
  formatMoney,
} from "./receiptFormatters";
import type { ReceiptTableSection } from "./buildReceiptTables";

export interface DomainReceiptSections {
  detailSections: ReceiptTableSection[];
  paymentRows: [string, string][];
  footerNote: string;
}

export function buildTripReceiptSections(receipt: TripBookingReceipt): DomainReceiptSections {
  const currency = receipt.payment?.currency || "EUR";
  const detailSections: ReceiptTableSection[] = [
    {
      title: "Booked Excursions & Services",
      head: ["#", "Excursion", "Type", "Travel Date", "Guests", "Add-ons & Transfer", "Subtotal"],
      columnStyles: {
        0: { cellWidth: 8, halign: "center" },
        2: { cellWidth: 15, halign: "center" },
        3: { cellWidth: 22 },
        4: { cellWidth: 25 },
        6: { cellWidth: 23, halign: "right", fontStyle: "bold" },
      },
      body: receipt.items.map((item, idx) => {
        const extras: string[] = [];
        if (item.selectedServices?.length) extras.push(item.selectedServices.join(", "));
        if (item.transferVehicleName) {
          const suffix =
            item.transferPrice && item.transferPrice > 0
              ? ` (${formatMoney(item.transferPrice, currency)})`
              : "";
          extras.push(`Transfer: ${item.transferVehicleName}${suffix}`);
        }
        return [
          String(idx + 1),
          item.tripName,
          item.categoryLabel || "Group",
          formatDateDisplay(item.leaveDate),
          formatGuestsBreakdown(item.noAdult, item.noChild, item.noInf),
          extras.length > 0 ? extras.join(" | ") : "Standard Included",
          item.subtotal > 0 ? formatMoney(item.subtotal, currency) : "On Contact",
        ];
      }),
    },
  ];

  const paymentRows: [string, string][] = [];
  const p = receipt.payment;
  if (p) {
    if (p.subtotal && p.subtotal > 0 && p.discountAmount && p.discountAmount > 0) {
      paymentRows.push(["Excursions Subtotal", formatMoney(p.subtotal, currency)]);
      paymentRows.push([
        `Promo Discount${p.promoCode ? ` (${p.promoCode})` : ""}`,
        `-${formatMoney(p.discountAmount, currency)}`,
      ]);
    }
    paymentRows.push([
      "Total Booking Value",
      p.totalAmount > 0
        ? p.onContact
          ? `${formatMoney(p.totalAmount, currency)} + On Contact`
          : formatMoney(p.totalAmount, currency)
        : "Price Confirmed on Contact",
    ]);
    if (p.depositPaid && p.depositPaid > 0) {
      paymentRows.push(["50% Deposit Paid Online", formatMoney(p.depositPaid, currency)]);
    }
    if (p.remainingAmount !== undefined && p.remainingAmount > 0) {
      paymentRows.push(["50% Balance Due on Arrival", formatMoney(p.remainingAmount, currency)]);
    }
    if (p.paymentStatus) paymentRows.push(["Payment Status", p.paymentStatus]);
    if (p.captureId) paymentRows.push(["PayPal Transaction ID", p.captureId]);
  }

  return {
    detailSections,
    paymentRows,
    footerNote:
      "Your guide will confirm exact hotel lobby pickup timing via WhatsApp 24 hours before your excursion.",
  };
}

export function buildHotelReceiptSections(receipt: HotelBookingReceipt): DomainReceiptSections {
  const nightsText = `${receipt.nightsCount} Night${receipt.nightsCount === 1 ? "" : "s"}`;
  const detailSections: ReceiptTableSection[] = [
    {
      title: "Accommodation Stay Details",
      head: ["Field", "Details"],
      isKeyValue: true,
      body: [
        ["Hotel / Resort", receipt.hotelName],
        ["Destination / Location", receipt.location || "Egypt"],
        [
          "Check-in / Check-out",
          `${formatDateDisplay(receipt.checkInDate)}  to  ${computeCheckOutDate(
            receipt.checkInDate,
            receipt.nightsCount
          )} (${nightsText})`,
        ],
        [
          "Rooms & Guests",
          `${receipt.rooms.length} Room${receipt.rooms.length === 1 ? "" : "s"}  |  ${formatGuestsBreakdown(
            receipt.totalAdults,
            receipt.totalChildren,
            receipt.totalInfants
          )}`,
        ],
      ],
    },
  ];

  if (receipt.rooms.length > 0) {
    detailSections.push({
      title: "Room & Rate Plan Breakdown",
      head: ["Room", "Rate / Board Plan", "Room Type", "Room View", "Guests"],
      columnStyles: {
        0: { cellWidth: 18, halign: "center", fontStyle: "bold" },
        2: { cellWidth: 32 },
        3: { cellWidth: 32 },
        4: { cellWidth: 38 },
      },
      body: receipt.rooms.map((r) => [
        `Room ${r.roomIndex}`,
        r.ratePlanName || "Standard Rate Plan",
        r.roomPlanName || "Standard Room",
        r.roomViewName || "Standard View",
        formatGuestsBreakdown(r.adults, r.children, r.infants),
      ]),
    });
  }

  return {
    detailSections,
    paymentRows: [
      ["Pricing & Payment", "Final rate confirmed directly by Egypt Travel Swiss Concierge"],
      ["Reservation Status", receipt.status],
    ],
    footerNote:
      "Our guest relations desk will re-confirm room availability, board plan, and any special requests prior to arrival.",
  };
}

export function buildFlightReceiptSections(receipt: FlightBookingReceipt): DomainReceiptSections {
  const legs: string[][] = [
    [
      "Outbound",
      receipt.departureAirport || "TBD",
      receipt.arrivalAirport || "TBD",
      `${formatDateDisplay(receipt.departureDate)}${receipt.departureTime ? ` at ${receipt.departureTime}` : ""}`,
      receipt.tripType,
    ],
  ];

  if (receipt.tripType === "Round-Trip" && receipt.returnDate) {
    legs.push([
      "Return",
      receipt.returnDepartureAirport || receipt.arrivalAirport || "TBD",
      receipt.returnArrivalAirport || receipt.departureAirport || "TBD",
      `${formatDateDisplay(receipt.returnDate)}${receipt.returnTime ? ` at ${receipt.returnTime}` : ""}`,
      receipt.tripType,
    ]);
  }

  const detailSections: ReceiptTableSection[] = [
    {
      title: "Flight Route & Schedule",
      head: ["Leg", "Departure Airport", "Arrival Airport", "Date & Time", "Trip Type"],
      columnStyles: {
        0: { cellWidth: 22, halign: "center", fontStyle: "bold" },
        3: { cellWidth: 38 },
        4: { cellWidth: 24, halign: "center" },
      },
      body: legs,
    },
  ];

  if (receipt.passengers.length > 0) {
    detailSections.push({
      title: "Passenger & Baggage Manifest",
      head: ["#", "Passenger Full Name", "Type", "Passport No.", "Baggage Allowance"],
      columnStyles: {
        0: { cellWidth: 9, halign: "center" },
        2: { cellWidth: 18, halign: "center" },
        3: { cellWidth: 28 },
      },
      body: receipt.passengers.map((p, idx) => [
        String(idx + 1),
        p.fullName,
        p.passengerType,
        p.passportNumber || "On File",
        p.baggageSummary || "Standard",
      ]),
    });
  }

  const extraRows: string[][] = [
    [
      "Direction & Passengers",
      `${receipt.bookingDirection}  |  ${receipt.passengersCount} Passenger${receipt.passengersCount === 1 ? "" : "s"}`,
    ],
    [
      "Airport Transfer",
      receipt.transferIncluded
        ? `Included${receipt.hotelDropoff ? ` (${receipt.hotelDropoff})` : ""}`
        : "Not Requested",
    ],
  ];
  if (receipt.notes) extraRows.push(["Special Requests", receipt.notes]);

  detailSections.push({
    title: "Additional Flight Preferences",
    head: ["Option", "Details"],
    isKeyValue: true,
    body: extraRows,
  });

  return {
    detailSections,
    paymentRows: [
      ["Fare Confirmation", "Live fare quote & e-ticket issuance handled by our Flight Desk"],
      ["Inquiry Status", receipt.status],
    ],
    footerNote:
      "Our flight specialists will contact you promptly with verified airline fare options and ticketing instructions.",
  };
}

export function buildDivingReceiptSections(receipt: DivingBookingReceipt): DomainReceiptSections {
  const currency = receipt.payment?.currency || "EUR";
  const detailSections: ReceiptTableSection[] = [
    {
      title: "Enrolled Diving Courses",
      head: ["#", "Course Name", "Start Date", "Participants", "Unit Price", "Subtotal"],
      columnStyles: {
        0: { cellWidth: 9, halign: "center" },
        2: { cellWidth: 26 },
        3: { cellWidth: 24, halign: "center" },
        4: { cellWidth: 25, halign: "right" },
        5: { cellWidth: 26, halign: "right", fontStyle: "bold" },
      },
      body: receipt.items.map((item, idx) => [
        String(idx + 1),
        item.courseName,
        formatDateDisplay(item.bookingDate),
        String(item.numberOfParticipants),
        formatMoney(item.unitPrice, currency),
        formatMoney(item.totalPrice, currency),
      ]),
    },
  ];

  const paymentRows: [string, string][] = [];
  const p = receipt.payment;
  if (p) {
    paymentRows.push(["Total Course Value", formatMoney(p.totalAmount, currency)]);
    if (p.depositPaid !== undefined && p.depositPaid > 0) {
      paymentRows.push(["50% Deposit Paid Online", formatMoney(p.depositPaid, currency)]);
    }
    if (p.remainingAmount !== undefined && p.remainingAmount > 0) {
      paymentRows.push(["50% Balance Due on Arrival", formatMoney(p.remainingAmount, currency)]);
    }
    if (p.paymentStatus) paymentRows.push(["Payment Status", p.paymentStatus]);
    if (p.captureId) paymentRows.push(["PayPal Transaction ID", p.captureId]);
  }

  return {
    detailSections,
    paymentRows,
    footerNote:
      "Equipment sizing, medical questionnaire, and certification details will be reviewed during your morning dive center check-in.",
  };
}

import {
  BookingReceiptData,
  BookingReceiptType,
} from "@/models/bookingReceipt";
import {
  formatDateDisplay,
  pairKeyValueRows,
  sanitizeRefForFilename,
} from "./receiptFormatters";
import {
  buildDivingReceiptSections,
  buildFlightReceiptSections,
  buildHotelReceiptSections,
  buildTripReceiptSections,
} from "./receiptSectionBuilders";

export interface ReceiptColumnStyle {
  cellWidth?: number;
  halign?: "left" | "center" | "right";
  fontStyle?: "normal" | "bold";
}

export interface ReceiptTableSection {
  title: string;
  head: string[];
  body: string[][];
  isKeyValue?: boolean;
  columnStyles?: Record<number, ReceiptColumnStyle>;
}

export interface BuiltReceiptDocumentModel {
  serviceLabel: string;
  reference: string;
  status: string;
  issuedDate: string;
  filename: string;
  overviewGridRows: [string, string, string, string][];
  detailSections: ReceiptTableSection[];
  paymentRows: [string, string][];
  footerNote: string;
}

const SERVICE_LABELS: Record<BookingReceiptType, string> = {
  trip: "Excursion & Trip Booking",
  hotel: "Hotel Accommodation Reservation",
  flight: "Flight Booking Inquiry",
  diving: "Diving Course Enrollment",
};

export function buildReceiptDocumentModel(
  receipt: BookingReceiptData
): BuiltReceiptDocumentModel {
  const serviceLabel = SERVICE_LABELS[receipt.type];
  const reference =
    receipt.bookingRef ||
    (receipt.id ? `#${receipt.id}` : `ETS-${Date.now().toString().slice(-6)}`);
  const issuedDate = formatDateDisplay(receipt.issuedAt);
  const filename = `Egypt-Travel-Swiss-Receipt-${receipt.type}-${sanitizeRefForFilename(reference)}.pdf`;

  const overviewPairs: [string, string][] = [
    ["Booking Reference", reference],
    ["Service Category", serviceLabel],
    ["Booking Status", receipt.status || "Confirmed"],
    ["Receipt Issued", issuedDate],
    ["Lead Guest", receipt.customer.fullName || "Valued Guest"],
  ];

  if (receipt.customer.email) overviewPairs.push(["Email Address", receipt.customer.email]);
  if (receipt.customer.phone) overviewPairs.push(["Phone / WhatsApp", receipt.customer.phone]);
  if (receipt.customer.nationality) overviewPairs.push(["Nationality", receipt.customer.nationality]);
  if (receipt.customer.hotelName) {
    const pickupText = receipt.customer.roomNo
      ? `${receipt.customer.hotelName} (Room ${receipt.customer.roomNo})`
      : receipt.customer.hotelName;
    overviewPairs.push(["Hotel / Pickup", pickupText]);
  }

  const overviewGridRows = pairKeyValueRows(overviewPairs);

  const built =
    receipt.type === "trip"
      ? buildTripReceiptSections(receipt)
      : receipt.type === "hotel"
      ? buildHotelReceiptSections(receipt)
      : receipt.type === "flight"
      ? buildFlightReceiptSections(receipt)
      : buildDivingReceiptSections(receipt);

  return {
    serviceLabel,
    reference,
    status: receipt.status,
    issuedDate,
    filename,
    overviewGridRows,
    detailSections: built.detailSections,
    paymentRows: built.paymentRows,
    footerNote: built.footerNote,
  };
}

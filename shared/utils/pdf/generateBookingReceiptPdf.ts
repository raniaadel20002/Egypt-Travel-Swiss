import type jsPDF from "jspdf";
import { BookingReceiptData } from "@/models/bookingReceipt";
import { buildReceiptDocumentModel } from "./buildReceiptTables";
import {
  loadReceiptFontAssets,
  loadReceiptLogoAsset,
  ReceiptFontAssets,
  ReceiptLogoAsset,
} from "./receiptAssets";

export interface ReceiptCompanyContact {
  email?: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
}

export interface GenerateReceiptPdfOptions {
  company?: ReceiptCompanyContact;
  logoOverride?: ReceiptLogoAsset | null;
  fontsOverride?: ReceiptFontAssets | null;
}

const BRAND_TEAL: [number, number, number] = [1, 62, 81];
const BRAND_GOLD: [number, number, number] = [232, 179, 74];
const TEXT_DARK: [number, number, number] = [30, 41, 59];
const TEXT_MUTED: [number, number, number] = [100, 116, 139];
const BORDER_GRAY: [number, number, number] = [213, 220, 224];
const MARGIN_X = 14;

function drawLogoWatermark(
  doc: jsPDF,
  GStateCtor: new (params: { opacity: number }) => unknown,
  logo: ReceiptLogoAsset | null
) {
  if (!logo) return;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const wmWidth = 114;
  const wmHeight = wmWidth / logo.aspectRatio;
  const x = (pageWidth - wmWidth) / 2;
  const y = (pageHeight - wmHeight) / 2;

  doc.saveGraphicsState();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  doc.setGState(new GStateCtor({ opacity: 0.075 }) as any);
  doc.addImage(logo.dataUrl, "PNG", x, y, wmWidth, wmHeight, undefined, "FAST");
  doc.restoreGraphicsState();
}

function drawSectionHeading(
  doc: jsPDF,
  title: string,
  y: number,
  fontName: string,
  onNewPage: () => void
): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  let nextY = y;
  if (nextY > pageHeight - 34) {
    doc.addPage();
    onNewPage();
    nextY = 18;
  }

  doc.setFont(fontName, "bold");
  doc.setFontSize(9);
  doc.setTextColor(...BRAND_TEAL);
  doc.text(title.toUpperCase(), MARGIN_X, nextY);

  doc.setDrawColor(...BRAND_GOLD);
  doc.setLineWidth(0.45);
  doc.line(MARGIN_X, nextY + 1.5, MARGIN_X + 32, nextY + 1.5);

  return nextY + 4;
}

export async function createBookingReceiptPdfDocument(
  receipt: BookingReceiptData,
  options: GenerateReceiptPdfOptions = {}
): Promise<{ doc: jsPDF; filename: string }> {
  const [{ jsPDF: JsPDFCtor, GState }, autoTableModule, logo, fonts] =
    await Promise.all([
      import("jspdf"),
      import("jspdf-autotable"),
      loadReceiptLogoAsset(options.logoOverride),
      loadReceiptFontAssets(options.fontsOverride),
    ]);

  const autoTable = autoTableModule.default;
  const model = buildReceiptDocumentModel(receipt);
  const doc = new JsPDFCtor({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  let fontName = "helvetica";
  if (fonts) {
    doc.addFileToVFS("Lato-Regular.ttf", fonts.regularBase64);
    doc.addFont("Lato-Regular.ttf", "Lato", "normal");
    doc.addFileToVFS("Lato-Bold.ttf", fonts.boldBase64);
    doc.addFont("Lato-Bold.ttf", "Lato", "bold");
    fontName = "Lato";
  }

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const watermarkedPages = new Set<number>();

  const ensureWatermarkOnCurrentPage = () => {
    const pageNo = doc.getCurrentPageInfo().pageNumber;
    if (!watermarkedPages.has(pageNo)) {
      watermarkedPages.add(pageNo);
      drawLogoWatermark(doc, GState, logo);
    }
  };

  ensureWatermarkOnCurrentPage();

  // Header Left: Website Logo + Brand Name + Contact Info
  let textStartX = MARGIN_X;
  if (logo) {
    const logoWidth = 18;
    const logoHeight = logoWidth / logo.aspectRatio;
    doc.addImage(logo.dataUrl, "PNG", MARGIN_X, 11, logoWidth, logoHeight, undefined, "FAST");
    textStartX = MARGIN_X + logoWidth + 4;
  }

  doc.setFont(fontName, "bold");
  doc.setFontSize(13.5);
  doc.setTextColor(...BRAND_TEAL);
  doc.text("EGYPT TRAVEL SWISS", textStartX, 17);

  doc.setFont(fontName, "normal");
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_MUTED);
  const contactParts = [
    options.company?.email &&
    options.company.email.toLowerCase() !== "hello@egyptdreams.com"
      ? options.company.email
      : "info@egyptTravelswiss.com",
    options.company?.phone || options.company?.whatsapp,
    options.company?.website &&
    !options.company.website.startsWith("localhost") &&
    !options.company.website.startsWith("127.0.0.1")
      ? options.company.website
      : "egypttravelswiss.com",
  ].filter(Boolean);
  doc.text(contactParts.join("  |  "), textStartX, 21.8);
  doc.text("Official Booking Confirmation & Voucher", textStartX, 26);

  // Header Right: Document Title, Reference, Issued Date
  doc.setFont(fontName, "bold");
  doc.setFontSize(12.5);
  doc.setTextColor(...BRAND_TEAL);
  doc.text("BOOKING RECEIPT", pageWidth - MARGIN_X, 16.5, { align: "right" });

  doc.setFont(fontName, "bold");
  doc.setFontSize(8.6);
  doc.setTextColor(...TEXT_DARK);
  doc.text(`Ref: ${model.reference}`, pageWidth - MARGIN_X, 21.5, { align: "right" });

  doc.setFont(fontName, "normal");
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_MUTED);
  doc.text(`Issued: ${model.issuedDate}`, pageWidth - MARGIN_X, 25.8, { align: "right" });

  // Header Divider Rule
  doc.setDrawColor(...BRAND_GOLD);
  doc.setLineWidth(0.75);
  doc.line(MARGIN_X, 31, pageWidth - MARGIN_X, 31);

  let cursorY = 37;

  const baseTableStyles = {
    font: fontName,
    fontSize: 8.2,
    cellPadding: { top: 2.2, right: 2.8, bottom: 2.2, left: 2.8 },
    textColor: TEXT_DARK,
    lineColor: BORDER_GRAY,
    lineWidth: 0.2,
    fillColor: false as unknown as undefined,
  };

  const headStyles = {
    fillColor: BRAND_TEAL,
    textColor: [255, 255, 255] as [number, number, number],
    fontStyle: "bold" as const,
    font: fontName,
    fontSize: 8.1,
    cellPadding: { top: 2.4, right: 2.8, bottom: 2.4, left: 2.8 },
  };

  const getLastY = () =>
    (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? cursorY;

  // Section 1: Compact 4-Column Booking & Customer Overview Table
  cursorY = drawSectionHeading(
    doc,
    "Booking & Customer Information",
    cursorY,
    fontName,
    ensureWatermarkOnCurrentPage
  );
  autoTable(doc, {
    startY: cursorY,
    margin: { left: MARGIN_X, right: MARGIN_X, bottom: 20 },
    theme: "grid",
    head: [["Field", "Details", "Field", "Details"]],
    body: model.overviewGridRows,
    styles: baseTableStyles,
    headStyles,
    columnStyles: {
      0: { cellWidth: 32, fontStyle: "bold", textColor: BRAND_TEAL },
      1: { cellWidth: 59 },
      2: { cellWidth: 32, fontStyle: "bold", textColor: BRAND_TEAL },
      3: { cellWidth: 59 },
    },
    willDrawPage: () => ensureWatermarkOnCurrentPage(),
  });
  cursorY = getLastY() + 6.5;

  // Section 2: Type-Specific Itemized Tables
  for (const section of model.detailSections) {
    cursorY = drawSectionHeading(
      doc,
      section.title,
      cursorY,
      fontName,
      ensureWatermarkOnCurrentPage
    );
    autoTable(doc, {
      startY: cursorY,
      margin: { left: MARGIN_X, right: MARGIN_X, bottom: 20 },
      theme: "grid",
      head: [section.head],
      body: section.body,
      styles: baseTableStyles,
      headStyles,
      columnStyles: section.isKeyValue
        ? { 0: { cellWidth: 46, fontStyle: "bold", textColor: BRAND_TEAL } }
        : section.columnStyles,
      willDrawPage: () => ensureWatermarkOnCurrentPage(),
    });
    cursorY = getLastY() + 6.5;
  }

  // Section 3: Payment & Financial Summary Table
  if (model.paymentRows.length > 0) {
    cursorY = drawSectionHeading(
      doc,
      "Payment & Financial Summary",
      cursorY,
      fontName,
      ensureWatermarkOnCurrentPage
    );
    autoTable(doc, {
      startY: cursorY,
      margin: { left: MARGIN_X, right: MARGIN_X, bottom: 22 },
      theme: "grid",
      head: [["Description", "Amount / Status"]],
      body: model.paymentRows,
      styles: baseTableStyles,
      headStyles,
      columnStyles: {
        0: { cellWidth: 68, fontStyle: "bold", textColor: BRAND_TEAL },
        1: { fontStyle: "bold", halign: "right" },
      },
      willDrawPage: () => ensureWatermarkOnCurrentPage(),
    });
    cursorY = getLastY() + 6;
  }

  // Concierge Note Box (gold outline, transparent fill so watermark stays visible)
  const noteLines = doc.splitTextToSize(model.footerNote, pageWidth - MARGIN_X * 2 - 8);
  const noteHeight = noteLines.length * 4.1 + 5;
  if (cursorY + noteHeight > pageHeight - 18) {
    doc.addPage();
    ensureWatermarkOnCurrentPage();
    cursorY = 18;
  }
  doc.setDrawColor(...BRAND_GOLD);
  doc.setLineWidth(0.35);
  doc.roundedRect(MARGIN_X, cursorY, pageWidth - MARGIN_X * 2, noteHeight, 2, 2, "S");
  doc.setFont(fontName, "normal");
  doc.setFontSize(8);
  doc.setTextColor(...TEXT_DARK);
  doc.text(noteLines, MARGIN_X + 4, cursorY + 4.6);

  // Page Footers on Every Page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...BORDER_GRAY);
    doc.setLineWidth(0.25);
    doc.line(MARGIN_X, pageHeight - 13, pageWidth - MARGIN_X, pageHeight - 13);

    doc.setFont(fontName, "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...TEXT_MUTED);
    doc.text(
      "Egypt Travel Swiss  -  Thank you for booking with us.",
      MARGIN_X,
      pageHeight - 8.5
    );
    doc.text(
      `Page ${p} of ${totalPages}`,
      pageWidth - MARGIN_X,
      pageHeight - 8.5,
      { align: "right" }
    );
  }

  return { doc, filename: model.filename };
}

export async function downloadBookingReceiptPdf(
  receipt: BookingReceiptData,
  options: GenerateReceiptPdfOptions = {}
): Promise<string> {
  const { doc, filename } = await createBookingReceiptPdfDocument(receipt, options);
  doc.save(filename);
  return filename;
}

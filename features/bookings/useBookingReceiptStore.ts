"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { BookingReceiptData, BookingReceiptType } from "@/models/bookingReceipt";

function buildReceiptKey(type: BookingReceiptType, id: string): string {
  return `${type}:${id || "latest"}`;
}

export interface BookingReceiptStoreState {
  receipts: Record<string, BookingReceiptData>;
  latestReceipt: BookingReceiptData | null;
  saveReceipt: (receipt: BookingReceiptData) => void;
  getReceipt: (
    type: BookingReceiptType,
    id?: string | null
  ) => BookingReceiptData | null;
  clearReceipts: () => void;
}

export const useBookingReceiptStore = create<BookingReceiptStoreState>()(
  persist(
    (set, get) => ({
      receipts: {},
      latestReceipt: null,

      saveReceipt: (receipt) => {
        const key = buildReceiptKey(receipt.type, receipt.id);
        set((state) => ({
          latestReceipt: receipt,
          receipts: {
            ...state.receipts,
            [key]: receipt,
          },
        }));
      },

      getReceipt: (type, id) => {
        const state = get();
        if (id) {
          const exact = state.receipts[buildReceiptKey(type, id)];
          if (exact) return exact;
        }
        if (
          state.latestReceipt &&
          state.latestReceipt.type === type &&
          (!id || !state.latestReceipt.id || state.latestReceipt.id === id)
        ) {
          return state.latestReceipt;
        }
        return null;
      },

      clearReceipts: () => set({ receipts: {}, latestReceipt: null }),
    }),
    {
      name: "egypt_travel_swiss_booking_receipts",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

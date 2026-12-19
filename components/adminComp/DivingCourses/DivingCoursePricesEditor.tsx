"use client";

import { FiDollarSign, FiPlus, FiTrash2 } from "react-icons/fi";
import { DivingCoursePriceItem } from "@/models/divingCourse";

interface DivingCoursePricesEditorProps {
  prices: DivingCoursePriceItem[];
  totalPrice: number;
  onChange: (prices: DivingCoursePriceItem[]) => void;
}

export default function DivingCoursePricesEditor({
  prices,
  totalPrice,
  onChange,
}: DivingCoursePricesEditorProps) {
  const breakdownSum = Number(
    prices.reduce((acc, item) => acc + (Number(item.amount) || 0), 0).toFixed(2)
  );
  const isBalanced =
    prices.length > 0 && Math.abs(breakdownSum - totalPrice) < 0.01;

  const handleAdd = () => {
    onChange([...prices, { key: "", amount: 0 }]);
  };

  const handleRemove = (index: number) => {
    onChange(prices.filter((_, idx) => idx !== index));
  };

  const handleKeyChange = (index: number, key: string) => {
    const next = [...prices];
    next[index] = { ...next[index], key };
    onChange(next);
  };

  const handleAmountChange = (index: number, raw: string) => {
    const parsed = parseFloat(raw);
    const next = [...prices];
    next[index] = {
      ...next[index],
      amount: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
    };
    onChange(next);
  };

  return (
    <div className="rounded-2xl border border-[#013E51]/10 bg-[#FAF7F2]/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#013E51]/10 text-[#013E51] flex items-center justify-center">
            <FiDollarSign className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-[#013E51]">
              Course Price Breakdown <span className="text-red-500">*</span>
            </h3>
            <p className="text-[11px] text-[#888888]">
              The sum of all breakdown items automatically sets the total course price.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#013E51] text-white text-[11px] font-bold hover:bg-[#013E51]/90 transition cursor-pointer shrink-0"
        >
          <FiPlus className="w-3.5 h-3.5 text-[#E8B34A]" />
          <span>Add Item</span>
        </button>
      </div>

      {prices.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-4 py-4 text-center text-xs text-gray-500">
          No price breakdown items yet. Click &quot;Add Item&quot; (e.g. Training, Equipment, Certification).
        </div>
      ) : (
        <div className="space-y-2">
          {prices.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center bg-white p-2.5 rounded-xl border border-gray-200"
            >
              <div className="sm:col-span-7">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Item Label (Key)
                </label>
                <input
                  type="text"
                  value={item.key}
                  onChange={(e) => handleKeyChange(index, e.target.value)}
                  placeholder="e.g. Course Fee, Equipment Rental, Certification"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-hidden focus:border-[#013E51]"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                  Amount (USD)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.amount || ""}
                  onChange={(e) => handleAmountChange(index, e.target.value)}
                  placeholder="e.g. 150"
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-hidden focus:border-[#013E51] font-semibold"
                />
              </div>

              <div className="sm:col-span-1 flex justify-end sm:pt-4">
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  title="Remove item"
                  className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition cursor-pointer"
                >
                  <FiTrash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2 px-1 text-xs">
            <span className="font-semibold text-[#013E51]/70">
              Breakdown Total
            </span>
            <span
              className={`font-bold ${
                isBalanced ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              ${breakdownSum.toLocaleString()} USD
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

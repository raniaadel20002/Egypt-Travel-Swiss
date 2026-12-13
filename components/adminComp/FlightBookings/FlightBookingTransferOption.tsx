interface FlightBookingTransferOptionProps {
  isIncludedTransferService: boolean;
  onChange: (value: boolean) => void;
}

export default function FlightBookingTransferOption({
  isIncludedTransferService,
  onChange,
}: FlightBookingTransferOptionProps) {
  return (
    <label className="flex items-start gap-3 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2]/70 p-3.5 cursor-pointer">
      <input
        type="checkbox"
        checked={isIncludedTransferService}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 rounded accent-[#013E51] cursor-pointer"
      />
      <span>
        <span className="block text-xs font-bold text-[#013E51]">
          Include transfer service
        </span>
        <span className="block mt-0.5 text-[11px] text-[#013E51]/65">
          Mark whether this booking includes an airport transfer.
        </span>
      </span>
    </label>
  );
}

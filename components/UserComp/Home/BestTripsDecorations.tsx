import { FaPlane, FaShip } from "react-icons/fa";

export default function BestTripsDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-[#E8B34A]/10"
    >
      <FaPlane className="absolute bottom-6 right-6 h-20 w-20 sm:bottom-9 sm:right-12 sm:h-28 sm:w-28" />
      <FaShip className="absolute bottom-7 left-6 h-16 w-16 sm:bottom-10 sm:left-12 sm:h-24 sm:w-24" />
    </div>
  );
}

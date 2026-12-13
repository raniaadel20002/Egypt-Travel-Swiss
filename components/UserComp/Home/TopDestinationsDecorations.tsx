import { FaLandmark, FaMapMarkedAlt } from "react-icons/fa";

export default function TopDestinationsDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-[#B78332]/10"
    >
      <FaMapMarkedAlt className="absolute bottom-4 left-5 h-20 w-20 sm:bottom-7 sm:left-10 sm:h-28 sm:w-28" />
      <FaLandmark className="absolute right-6 top-8 h-16 w-16 sm:right-12 sm:top-10 sm:h-24 sm:w-24" />
    </div>
  );
}

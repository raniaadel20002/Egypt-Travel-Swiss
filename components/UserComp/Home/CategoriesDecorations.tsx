import { FaCamera, FaUmbrellaBeach } from "react-icons/fa";

export default function CategoriesDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden text-[#B78332]/10"
    >
      <FaUmbrellaBeach className="absolute right-5 top-6 h-20 w-20 sm:right-12 sm:top-8 sm:h-28 sm:w-28" />
      <FaCamera className="absolute bottom-5 left-5 h-16 w-16 sm:bottom-8 sm:left-12 sm:h-24 sm:w-24" />
    </div>
  );
}

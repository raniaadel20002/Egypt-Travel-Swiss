import Image from "next/image";

interface PageLogoWatermarkProps {
  className?: string;
}

export default function PageLogoWatermark({
  className = "",
}: PageLogoWatermarkProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden ${className}`.trim()}
    >
      <Image
        src="/logo-dark.png"
        alt=""
        width={720}
        height={720}
        priority={false}
        className="w-[380px] sm:w-[540px] lg:w-[680px] h-auto object-contain opacity-[0.075] sm:opacity-[0.09]"
      />
    </div>
  );
}

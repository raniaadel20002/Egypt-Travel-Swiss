"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function DestinationsHero() {
  const { dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[360px] w-full items-center overflow-hidden bg-[#013E51] sm:min-h-[400px] lg:min-h-[440px]">
      <Image
        src="/Destinations/destination-hero.jpg"
        alt="The Great Pyramid of Giza at sunset"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#01232e]/80 via-[#01232e]/45 to-[#01232e]/10" />

      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 22 }}
        animate={reduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0.15 : 0.75, ease: EASE }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16"
      >
        <div className="max-w-3xl">
          <p className="mb-3 font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.24em] text-[#E8B34A] sm:text-sm">
            {dict.destinations.header.eyebrow}
          </p>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {dict.destinations.header.title}
          </h1>
          <p className="mt-5 max-w-3xl font-[family-name:var(--font-lato)] text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
            {dict.destinations.header.subtitle}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

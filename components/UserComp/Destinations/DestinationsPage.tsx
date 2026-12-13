"use client";

import { useMemo } from "react";
import { FiCompass, FiMapPin, FiSun } from "react-icons/fi";
import DestinationCard from "./DestinationCard";
import DestinationsHero from "./DestinationsHero";
import DestinationsInquiryForm from "./DestinationsInquiryForm";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

export default function DestinationsPage() {
  const { locale, dictionary: dict } = useLocale();
  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: destinations = [], isLoading } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  return (
    <div className="w-full bg-[#F7EDE1] min-h-screen">
      <DestinationsHero />

      <section className="relative isolate overflow-hidden py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden text-[#D6A444]/15"
        >
          <FiCompass className="absolute -left-16 top-12 h-56 w-56 -rotate-12 sm:h-72 sm:w-72" />
          <FiMapPin className="absolute -right-10 top-1/4 h-40 w-40 sm:right-[6%] sm:h-56 sm:w-56" />
          <FiSun className="absolute bottom-0 right-[24%] h-36 w-36 sm:h-52 sm:w-52" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16">
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="w-full aspect-[1.05/1] sm:aspect-square rounded-[12px] bg-[#013E51]/10 animate-pulse"
                />
              ))}
            </div>
          )}

          {!isLoading && destinations.length === 0 && (
            <div className="text-center py-16">
              <p className="font-[family-name:var(--font-lato)] text-lg text-[#013E51]/70">
                {dict.destinations.states.empty}
              </p>
            </div>
          )}

          {!isLoading && destinations.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {destinations.map((dest, index) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-4 pb-12 sm:px-8 sm:pb-16 lg:px-16">
        <DestinationsInquiryForm destinations={destinations} />
      </div>
    </div>
  );
}

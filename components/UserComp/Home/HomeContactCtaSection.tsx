"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function HomeContactCtaSection() {
  const { locale, dictionary } = useLocale();
  const content = dictionary.homePage.contactCta;

  return (
    <section className="w-full bg-[#F5ECE1] py-12 sm:py-14">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
        <div className="max-w-2xl">
          <span className="mb-2 block font-[family-name:var(--font-lato)] text-xs font-bold uppercase tracking-[0.2em] text-[#9A6B37] sm:text-sm">
            {content.eyebrow}
          </span>
          <h2 className="mb-2 font-[family-name:var(--font-cormorant)] text-3xl font-bold leading-tight text-[#013E51] sm:text-4xl">
            {content.heading}
          </h2>
          <p className="font-[family-name:var(--font-lato)] text-sm leading-relaxed text-[#013E51]/75 sm:text-base">
            {content.subtitle}
          </p>
        </div>

        <Link
          href={`/${locale}/contact`}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-end rounded-full bg-[#013E51] px-8 py-4 font-[family-name:var(--font-lato)] text-base font-bold text-white transition-colors hover:bg-[#024f68] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#013E51] md:self-center"
        >
          {content.button}
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

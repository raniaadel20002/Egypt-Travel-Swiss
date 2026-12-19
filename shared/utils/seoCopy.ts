import { SupportedLocale } from "@/features/i18n/i18nConfig";

export type SeoRouteKey =
  | "home"
  | "about"
  | "trips"
  | "destinations"
  | "categories"
  | "trip-types"
  | "accommodation"
  | "diving-courses"
  | "flights"
  | "transfers"
  | "blog"
  | "faq"
  | "contact";

export interface LocalizedSeoEntry {
  title: string;
  description: string;
}

export const ROUTE_SEO_COPY: Record<
  SeoRouteKey,
  Record<SupportedLocale, LocalizedSeoEntry>
> = {
  home: {
    en: {
      title: "Egypt Travel Swiss | Luxury Egypt Tours & Tailor-Made Holidays",
      description:
        "Discover Egypt with Egypt Travel Swiss. Curated Nile cruises, Red Sea diving, private airport transfers, luxury hotels, and tailor-made cultural tours.",
    },
    de: {
      title: "Egypt Travel Swiss | Luxusreisen & maßgeschneiderte Ägypten-Touren",
      description:
        "Entdecken Sie Ägypten mit Egypt Travel Swiss. Ausgewählte Nilkreuzfahrten, Tauchen im Roten Meer, private Flughafentransfers, Luxushotels und individuelle Kulturreisen.",
    },
  },
  about: {
    en: {
      title: "About Us",
      description:
        "Learn about Egypt Travel Swiss, our Swiss-standard hospitality, local Egyptology experts, and commitment to unforgettable journeys.",
    },
    de: {
      title: "Über uns",
      description:
        "Erfahren Sie mehr über Egypt Travel Swiss, unsere Gastfreundschaft nach Schweizer Standards, lokale Ägyptologen und unvergessliche Reiseerlebnisse.",
    },
  },
  trips: {
    en: {
      title: "Egypt Tours & Trips",
      description:
        "Browse curated Egypt tours, Pyramids excursions, Luxor and Aswan Nile cruises, desert safaris, and Red Sea day trips.",
    },
    de: {
      title: "Ägypten-Touren & Ausflüge",
      description:
        "Entdecken Sie ausgewählte Ägypten-Touren, Ausflüge zu den Pyramiden, Nilkreuzfahrten nach Luxor und Assuan, Wüstensafaris und Tagestouren am Roten Meer.",
    },
  },
  destinations: {
    en: {
      title: "Destinations in Egypt",
      description:
        "Explore Egypt's iconic destinations: Cairo, Giza, Luxor, Aswan, Hurghada, Sharm El Sheikh, Marsa Alam, and Alexandria.",
    },
    de: {
      title: "Reiseziele in Ägypten",
      description:
        "Erkunden Sie die bekanntesten Reiseziele Ägyptens: Kairo, Gizeh, Luxor, Assuan, Hurghada, Sharm El Sheikh, Marsa Alam und Alexandria.",
    },
  },
  categories: {
    en: {
      title: "Tour Categories",
      description:
        "Find Egypt experiences by category: cultural heritage, sea adventures, desert safaris, family holidays, and private luxury tours.",
    },
    de: {
      title: "Tour-Kategorien",
      description:
        "Finden Sie Ägypten-Erlebnisse nach Kategorie: Kulturerbe, Meeresabenteuer, Wüstensafaris, Familienurlaub und private Luxustouren.",
    },
  },
  "trip-types": {
    en: {
      title: "Trip Types & Experiences",
      description:
        "Compare Egypt trip styles from private guided tours and Nile cruises to full-day excursions and multi-day itineraries.",
    },
    de: {
      title: "Reisearten & Erlebnisse",
      description:
        "Vergleichen Sie unsere Reisearten in Ägypten: private Führungen, Nilkreuzfahrten, Ganztagesausflüge und mehrtägige Reiserouten.",
    },
  },
  accommodation: {
    en: {
      title: "Hotels & Resorts in Egypt",
      description:
        "Book handpicked luxury hotels, beachfront Red Sea resorts, and boutique stays across Egypt with transparent rates.",
    },
    de: {
      title: "Hotels & Resorts in Ägypten",
      description:
        "Buchen Sie handverlesene Luxushotels, Strandresorts am Roten Meer und Boutique-Unterkünfte in ganz Ägypten zu transparenten Preisen.",
    },
  },
  "diving-courses": {
    en: {
      title: "Red Sea Diving Courses",
      description:
        "Train with certified instructors in the Red Sea. Explore beginner, PADI Open Water, Advanced, and specialty diving courses in Egypt.",
    },
    de: {
      title: "Tauchkurse im Roten Meer",
      description:
        "Trainieren Sie mit zertifizierten Tauchlehrern im Roten Meer. Entdecken Sie Anfänger-, PADI Open Water-, Advanced- und Spezialkurse in Ägypten.",
    },
  },
  flights: {
    en: {
      title: "Domestic & International Flight Inquiries",
      description:
        "Request tailored flight bookings between Cairo, Luxor, Aswan, Hurghada, and Sharm El Sheikh with Egypt Travel Swiss.",
    },
    de: {
      title: "Inlands- & internationale Fluganfragen",
      description:
        "Fordern Sie maßgeschneiderte Flugangebote zwischen Kairo, Luxor, Assuan, Hurghada und Sharm El Sheikh mit Egypt Travel Swiss an.",
    },
  },
  transfers: {
    en: {
      title: "Private Airport & City Transfers in Egypt",
      description:
        "Book reliable private airport pickups and intercity transfers across Egypt with modern air-conditioned vehicles and professional drivers.",
    },
    de: {
      title: "Private Flughafen- & Stadttransfers in Ägypten",
      description:
        "Buchen Sie zuverlässige private Flughafenabholungen und Transfers in Ägypten mit modernen klimatisierten Fahrzeugen und erfahrenen Fahrern.",
    },
  },
  blog: {
    en: {
      title: "Egypt Travel Blog & Guides",
      description:
        "Read insider Egypt travel guides, cultural insights, packing tips, and Red Sea diving stories from our local experts.",
    },
    de: {
      title: "Ägypten-Reiseblog & Reiseführer",
      description:
        "Lesen Sie Insider-Reiseführer für Ägypten, kulturelle Einblicke, Packtipps und Tauchgeschichten vom Roten Meer von unseren lokalen Experten.",
    },
  },
  faq: {
    en: {
      title: "Frequently Asked Questions",
      description:
        "Find answers to common questions about Egypt visas, tour bookings, payments, airport transfers, and travel safety.",
    },
    de: {
      title: "Häufig gestellte Fragen",
      description:
        "Finden Sie Antworten auf häufige Fragen zu Visa für Ägypten, Tourbuchungen, Zahlungen, Flughafentransfers und Reisesicherheit.",
    },
  },
  contact: {
    en: {
      title: "Contact Us",
      description:
        "Get in touch with Egypt Travel Swiss for custom Egypt itineraries, group bookings, WhatsApp concierge support, and inquiries.",
    },
    de: {
      title: "Kontakt",
      description:
        "Kontaktieren Sie Egypt Travel Swiss für individuelle Ägypten-Reiserouten, Gruppenbuchungen, WhatsApp-Concierge-Support und Anfragen.",
    },
  },
};

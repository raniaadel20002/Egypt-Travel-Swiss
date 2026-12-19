export type DomainFaqType = "flights" | "hotels" | "trips" | "diving-courses";

export interface DomainFaqTranslationInput {
  en: string;
  fr: string;
  ru: string;
  ro: string;
  it: string;
}

export function createEmptyDomainFaqTranslation(): DomainFaqTranslationInput {
  return {
    en: "",
    fr: "",
    ru: "",
    ro: "",
    it: "",
  };
}

export type DomainFaqTarget =
  | { domain: "flights" }
  | { domain: "hotels"; hotelId: number }
  | { domain: "trips"; tripId: number }
  | { domain: "diving-courses"; courseId: string };

export interface DomainFaqApiItem {
  id: number;
  question: string;
  answer: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface DomainFaqMultiLangDetails {
  id: number;
  question: DomainFaqTranslationInput;
  answer: DomainFaqTranslationInput;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateDomainFaqPayload {
  question: DomainFaqTranslationInput;
  answer: DomainFaqTranslationInput;
}

export interface UpdateDomainFaqPayload {
  id: number;
  question: DomainFaqTranslationInput;
  answer: DomainFaqTranslationInput;
}

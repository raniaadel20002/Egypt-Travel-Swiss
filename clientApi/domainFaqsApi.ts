import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  CreateDomainFaqPayload,
  DomainFaqApiItem,
  DomainFaqMultiLangDetails,
  DomainFaqTarget,
  DomainFaqTranslationInput,
  DomainFaqType,
  UpdateDomainFaqPayload,
} from "@/models/domainFaq";

type RawEnvelope<T> = ApiResponse<T> & {
  Success?: boolean;
  Message?: string;
  Data?: T;
};

function extractData<T>(payload?: RawEnvelope<T>): T | undefined {
  if (!payload) return undefined;
  return payload.data !== undefined ? payload.data : payload.Data;
}

function isSuccess<T>(payload?: RawEnvelope<T>): boolean {
  if (!payload) return false;
  if (typeof payload.success === "boolean") return payload.success;
  if (typeof payload.Success === "boolean") return payload.Success;
  return true;
}

function extractMessage<T>(
  payload: RawEnvelope<T> | undefined,
  fallback: string
): string {
  return payload?.message || payload?.Message || fallback;
}

export function getDomainFaqCollectionPath(target: DomainFaqTarget): string {
  switch (target.domain) {
    case "flights":
      return "/api/flights/faqs";
    case "hotels":
      return `/api/hotels/${target.hotelId}/faqs`;
    case "trips":
      return `/api/trips/${target.tripId}/faqs`;
    case "diving-courses":
      return `/api/diving-courses/${encodeURIComponent(target.courseId)}/faqs`;
  }
}

export function getDomainFaqItemPath(domain: DomainFaqType, id: number): string {
  return `/api/${domain}/faqs/${id}`;
}

export async function getDomainFaqs(
  target: DomainFaqTarget,
  language = "en"
): Promise<DomainFaqApiItem[]> {
  const response = await apiClient.get<RawEnvelope<DomainFaqApiItem[]>>(
    getDomainFaqCollectionPath(target),
    {
      headers: {
        "Accept-Language": language.toLowerCase(),
      },
    }
  );
  const data = extractData(response.data);
  return isSuccess(response.data) && Array.isArray(data) ? data : [];
}

export async function getDomainFaqById(
  domain: DomainFaqType,
  id: number,
  language = "en"
): Promise<DomainFaqApiItem> {
  const response = await apiClient.get<RawEnvelope<DomainFaqApiItem>>(
    getDomainFaqItemPath(domain, id),
    {
      headers: {
        "Accept-Language": language.toLowerCase(),
      },
    }
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to fetch FAQ item"));
}

export async function getDomainFaqAllLanguages(
  domain: DomainFaqType,
  id: number
): Promise<DomainFaqMultiLangDetails> {
  const results = await Promise.all(
    TRIP_TYPE_LANGUAGES.map(async (lang) => {
      try {
        const data = await getDomainFaqById(domain, id, lang.code);
        return {
          langKey: lang.code.toLowerCase() as keyof DomainFaqTranslationInput,
          data,
        };
      } catch {
        return {
          langKey: lang.code.toLowerCase() as keyof DomainFaqTranslationInput,
          data: null,
        };
      }
    })
  );

  const enItem = results.find((r) => r.langKey === "en")?.data;
  const firstAvailable = results.find((r) => r.data)?.data;
  const baseItem = enItem || firstAvailable;

  const question: DomainFaqTranslationInput = {
    en: results.find((r) => r.langKey === "en")?.data?.question || "",
    fr: results.find((r) => r.langKey === "fr")?.data?.question || "",
    ru: results.find((r) => r.langKey === "ru")?.data?.question || "",
    ro: results.find((r) => r.langKey === "ro")?.data?.question || "",
    it: results.find((r) => r.langKey === "it")?.data?.question || "",
  };

  const answer: DomainFaqTranslationInput = {
    en: results.find((r) => r.langKey === "en")?.data?.answer || "",
    fr: results.find((r) => r.langKey === "fr")?.data?.answer || "",
    ru: results.find((r) => r.langKey === "ru")?.data?.answer || "",
    ro: results.find((r) => r.langKey === "ro")?.data?.answer || "",
    it: results.find((r) => r.langKey === "it")?.data?.answer || "",
  };

  return {
    id,
    question,
    answer,
    createdAt: baseItem?.createdAt || "",
    updatedAt: baseItem?.updatedAt || null,
  };
}

export async function createDomainFaq(
  target: DomainFaqTarget,
  payload: CreateDomainFaqPayload
): Promise<DomainFaqApiItem> {
  const response = await apiClient.post<RawEnvelope<DomainFaqApiItem>>(
    getDomainFaqCollectionPath(target),
    payload,
    {
      headers: {
        "Accept-Language": "en",
      },
    }
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to create FAQ"));
}

export async function updateDomainFaq(
  domain: DomainFaqType,
  payload: UpdateDomainFaqPayload
): Promise<DomainFaqApiItem> {
  const response = await apiClient.put<RawEnvelope<DomainFaqApiItem>>(
    getDomainFaqItemPath(domain, payload.id),
    payload,
    {
      headers: {
        "Accept-Language": "en",
      },
    }
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to update FAQ"));
}

export async function deleteDomainFaq(
  domain: DomainFaqType,
  id: number
): Promise<void> {
  const response = await apiClient.delete<RawEnvelope<string>>(
    getDomainFaqItemPath(domain, id)
  );
  if (!isSuccess(response.data)) {
    throw new Error(extractMessage(response.data, "Failed to delete FAQ"));
  }
}

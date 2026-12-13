import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import { HotelTranslationInput } from "@/models/hotel";
import {
  CreateHotelViewPayload,
  HotelViewApiItem,
  HotelViewMultiLangDetails,
  HotelViewsQueryParams,
  UpdateHotelViewPayload,
} from "@/models/hotelRoomConfig";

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

function extractMessage<T>(payload: RawEnvelope<T> | undefined, fallback: string): string {
  return payload?.message || payload?.Message || fallback;
}

export async function getHotelViews(
  params?: HotelViewsQueryParams
): Promise<HotelViewApiItem[]> {
  const queryParams: Record<string, unknown> = {};

  if (params?.PageNumber) queryParams.pageNumber = params.PageNumber;
  if (params?.PageSize) queryParams.pageSize = params.PageSize;
  if (params?.HotelId) queryParams.hotelId = params.HotelId;
  if (params?.Language) queryParams.language = params.Language;

  const headers: Record<string, string> = {};
  if (params?.Language) {
    headers["Accept-Language"] = String(params.Language);
  }

  const response = await apiClient.get<RawEnvelope<HotelViewApiItem[]>>(
    "/api/HotelViews",
    {
      params: Object.keys(queryParams).length > 0 ? queryParams : undefined,
      headers: Object.keys(headers).length > 0 ? headers : undefined,
    }
  );

  const data = extractData(response.data);
  return isSuccess(response.data) && Array.isArray(data) ? data : [];
}

export async function getHotelViewById(
  id: number,
  language?: string
): Promise<HotelViewApiItem> {
  const headers: Record<string, string> = {};
  if (language) {
    headers["Accept-Language"] = language;
  }

  const response = await apiClient.get<RawEnvelope<HotelViewApiItem>>(
    `/api/HotelViews/${id}`,
    {
      params: language ? { language } : undefined,
      headers: Object.keys(headers).length > 0 ? headers : undefined,
    }
  );

  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to fetch hotel view"));
}

export async function getHotelViewAllLanguages(
  id: number
): Promise<HotelViewMultiLangDetails> {
  const results = await Promise.all(
    TRIP_TYPE_LANGUAGES.map(async (lang) => {
      try {
        const data = await getHotelViewById(id, lang.code);
        return {
          langKey: lang.code.toLowerCase() as keyof HotelTranslationInput,
          data,
        };
      } catch {
        return {
          langKey: lang.code.toLowerCase() as keyof HotelTranslationInput,
          data: null,
        };
      }
    })
  );

  const enItem = results.find((r) => r.langKey === "en")?.data;
  const firstAvailable = results.find((r) => r.data)?.data;
  const baseItem = enItem || firstAvailable;

  const nameTranslations: HotelTranslationInput = {
    en: results.find((r) => r.langKey === "en")?.data?.name || "",
    fr: results.find((r) => r.langKey === "fr")?.data?.name || "",
    ru: results.find((r) => r.langKey === "ru")?.data?.name || "",
    ro: results.find((r) => r.langKey === "ro")?.data?.name || "",
    it: results.find((r) => r.langKey === "it")?.data?.name || "",
  };

  return {
    id,
    hotelId: baseItem?.hotelId || 0,
    hotelName: baseItem?.hotelName || "",
    name: nameTranslations,
    createdAt: baseItem?.createdAt || "",
    updatedAt: baseItem?.updatedAt || null,
  };
}

export async function createHotelView(
  payload: CreateHotelViewPayload
): Promise<HotelViewApiItem> {
  const response = await apiClient.post<RawEnvelope<HotelViewApiItem>>(
    "/api/HotelViews",
    payload
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to create hotel view"));
}

export async function updateHotelView(
  payload: UpdateHotelViewPayload
): Promise<HotelViewApiItem> {
  const response = await apiClient.put<RawEnvelope<HotelViewApiItem>>(
    `/api/HotelViews/${payload.id}`,
    payload
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to update hotel view"));
}

export async function deleteHotelView(id: number): Promise<void> {
  const response = await apiClient.delete<RawEnvelope<string>>(
    `/api/HotelViews/${id}`
  );
  if (!isSuccess(response.data)) {
    throw new Error(extractMessage(response.data, "Failed to delete hotel view"));
  }
}

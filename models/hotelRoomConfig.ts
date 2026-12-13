import { HotelTranslationInput } from "./hotel";

export interface HotelViewSimpleApiItem {
  id: number;
  name: string;
}

export interface HotelViewApiItem {
  id: number;
  hotelId: number;
  hotelName: string;
  name: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface HotelViewMultiLangDetails {
  id: number;
  hotelId: number;
  hotelName: string;
  name: HotelTranslationInput;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateHotelViewPayload {
  hotelId: number;
  name: HotelTranslationInput;
}

export interface UpdateHotelViewPayload {
  id: number;
  hotelId: number;
  name: HotelTranslationInput;
}

export interface HotelViewsQueryParams {
  PageNumber?: number;
  PageSize?: number;
  HotelId?: number;
  Language?: string;
}

export interface RoomPlanApiItem {
  id: number;
  name: string;
  description: string;
  maxAdultPerson: number;
}

export interface CreateRoomPlanPayload {
  name: string;
  description: string;
  maxAdultPerson: number;
}

export interface UpdateRoomPlanPayload {
  id: number;
  name: string;
  description: string;
  maxAdultPerson: number;
}

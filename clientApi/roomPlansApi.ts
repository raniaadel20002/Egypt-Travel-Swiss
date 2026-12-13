import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  CreateRoomPlanPayload,
  RoomPlanApiItem,
  UpdateRoomPlanPayload,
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

export async function getRoomPlans(): Promise<RoomPlanApiItem[]> {
  const response = await apiClient.get<RawEnvelope<RoomPlanApiItem[]>>("/api/RoomPlans");
  const data = extractData(response.data);
  return Array.isArray(data) ? data : [];
}

export async function getRoomPlanById(id: number): Promise<RoomPlanApiItem> {
  const response = await apiClient.get<RawEnvelope<RoomPlanApiItem>>(
    `/api/RoomPlans/${id}`
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to fetch room plan"));
}

export async function createRoomPlan(
  payload: CreateRoomPlanPayload
): Promise<RoomPlanApiItem> {
  const response = await apiClient.post<RawEnvelope<RoomPlanApiItem>>(
    "/api/RoomPlans",
    payload
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to create room plan"));
}

export async function updateRoomPlan(
  payload: UpdateRoomPlanPayload
): Promise<RoomPlanApiItem> {
  const response = await apiClient.put<RawEnvelope<RoomPlanApiItem>>(
    `/api/RoomPlans/${payload.id}`,
    payload
  );
  const data = extractData(response.data);
  if (isSuccess(response.data) && data) {
    return data;
  }
  throw new Error(extractMessage(response.data, "Failed to update room plan"));
}

export async function deleteRoomPlan(id: number): Promise<void> {
  const response = await apiClient.delete<RawEnvelope<string>>(
    `/api/RoomPlans/${id}`
  );
  if (!isSuccess(response.data)) {
    throw new Error(extractMessage(response.data, "Failed to delete room plan"));
  }
}

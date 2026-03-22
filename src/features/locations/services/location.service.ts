import { apiFetch } from "@/shared/utils/api-client";
import {
  LocationSchema,
  LocationsResponseSchema,
  type Location,
  type LocationFilters,
  type LocationsResponse,
} from "../schemas/location.schema";

export const locationService = {
  async getAll(filters: LocationFilters): Promise<LocationsResponse> {
    const raw = await apiFetch("/location", { ...filters });
    return LocationsResponseSchema.parse(raw);
  },

  async getById(id: number): Promise<Location> {
    const raw = await apiFetch(`/location/${id}`);
    return LocationSchema.parse(raw);
  },

  async getMultiple(ids: number[]): Promise<Location[]> {
    if (ids.length === 0) return [];
    const raw = await apiFetch(`/location/${ids.join(",")}`);
    const data = Array.isArray(raw) ? raw : [raw];
    return data.map((item) => LocationSchema.parse(item));
  },
};

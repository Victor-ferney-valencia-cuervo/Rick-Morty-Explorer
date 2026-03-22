import { z } from "zod";
import { PaginatedResponseSchema } from "@/shared/types/api";

export const LocationSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string(),
  dimension: z.string(),
  residents: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
});

export const LocationsResponseSchema = PaginatedResponseSchema(LocationSchema);

export const LocationFiltersSchema = z.object({
  name: z.string().optional(),
  type: z.string().optional(),
  dimension: z.string().optional(),
  page: z.number().optional(),
});

export type Location = z.infer<typeof LocationSchema>;
export type LocationFilters = z.infer<typeof LocationFiltersSchema>;
export type LocationsResponse = z.infer<typeof LocationsResponseSchema>;

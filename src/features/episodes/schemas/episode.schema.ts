import { z } from "zod";
import { PaginatedResponseSchema } from "@/shared/types/api";

export const EpisodeSchema = z.object({
  id: z.number(),
  name: z.string(),
  air_date: z.string(),
  episode: z.string(),
  characters: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
});

export const EpisodesResponseSchema = PaginatedResponseSchema(EpisodeSchema);

export const EpisodeFiltersSchema = z.object({
  name: z.string().optional(),
  episode: z.string().optional(),
  page: z.number().optional(),
});

export type Episode = z.infer<typeof EpisodeSchema>;
export type EpisodeFilters = z.infer<typeof EpisodeFiltersSchema>;
export type EpisodesResponse = z.infer<typeof EpisodesResponseSchema>;

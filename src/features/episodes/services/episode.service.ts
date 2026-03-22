import { apiFetch } from "@/shared/utils/api-client";
import {
  EpisodeSchema,
  EpisodesResponseSchema,
  type Episode,
  type EpisodeFilters,
  type EpisodesResponse,
} from "../schemas/episode.schema";

export const episodeService = {
  async getAll(filters: EpisodeFilters): Promise<EpisodesResponse> {
    const raw = await apiFetch("/episode", { ...filters });
    return EpisodesResponseSchema.parse(raw);
  },

  async getById(id: number): Promise<Episode> {
    const raw = await apiFetch(`/episode/${id}`);
    return EpisodeSchema.parse(raw);
  },

  async getMultiple(ids: number[]): Promise<Episode[]> {
    if (ids.length === 0) return [];
    const raw = await apiFetch(`/episode/${ids.join(",")}`);
    const data = Array.isArray(raw) ? raw : [raw];
    return data.map((item) => EpisodeSchema.parse(item));
  },
};

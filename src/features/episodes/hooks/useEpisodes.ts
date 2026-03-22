import { useQuery } from "@tanstack/react-query";
import { episodeService } from "../services/episode.service";
import type { EpisodeFilters } from "../schemas/episode.schema";

export const episodeKeys = {
  all: ["episodes"] as const,
  lists: () => [...episodeKeys.all, "list"] as const,
  list: (filters: EpisodeFilters) => [...episodeKeys.lists(), filters] as const,
  details: () => [...episodeKeys.all, "detail"] as const,
  detail: (id: number) => [...episodeKeys.details(), id] as const,
  multiple: (ids: number[]) => [...episodeKeys.all, "multiple", ids] as const,
};

export function useEpisodes(filters: EpisodeFilters) {
  return useQuery({
    queryKey: episodeKeys.list(filters),
    queryFn: () => episodeService.getAll(filters),
  });
}

export function useEpisode(id: number) {
  return useQuery({
    queryKey: episodeKeys.detail(id),
    queryFn: () => episodeService.getById(id),
    enabled: id > 0,
  });
}

export function useMultipleEpisodes(ids: number[]) {
  return useQuery({
    queryKey: episodeKeys.multiple(ids),
    queryFn: () => episodeService.getMultiple(ids),
    enabled: ids.length > 0,
  });
}

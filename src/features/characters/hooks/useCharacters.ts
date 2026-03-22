import { useQuery } from "@tanstack/react-query";
import { characterService } from "../services/character.service";
import type { CharacterFilters } from "../schemas/character.schema";

export const characterKeys = {
  all: ["characters"] as const,
  lists: () => [...characterKeys.all, "list"] as const,
  list: (filters: CharacterFilters) => [...characterKeys.lists(), filters] as const,
  details: () => [...characterKeys.all, "detail"] as const,
  detail: (id: number) => [...characterKeys.details(), id] as const,
  multiple: (ids: number[]) => [...characterKeys.all, "multiple", ids] as const,
};

export function useCharacters(filters: CharacterFilters) {
  return useQuery({
    queryKey: characterKeys.list(filters),
    queryFn: () => characterService.getAll(filters),
  });
}

export function useCharacter(id: number) {
  return useQuery({
    queryKey: characterKeys.detail(id),
    queryFn: () => characterService.getById(id),
    enabled: id > 0,
  });
}

export function useMultipleCharacters(ids: number[]) {
  return useQuery({
    queryKey: characterKeys.multiple(ids),
    queryFn: () => characterService.getMultiple(ids),
    enabled: ids.length > 0,
  });
}

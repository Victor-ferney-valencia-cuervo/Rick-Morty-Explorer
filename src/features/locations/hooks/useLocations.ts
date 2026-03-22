import { useQuery } from "@tanstack/react-query";
import { locationService } from "../services/location.service";
import type { LocationFilters } from "../schemas/location.schema";

export const locationKeys = {
  all: ["locations"] as const,
  lists: () => [...locationKeys.all, "list"] as const,
  list: (filters: LocationFilters) => [...locationKeys.lists(), filters] as const,
  details: () => [...locationKeys.all, "detail"] as const,
  detail: (id: number) => [...locationKeys.details(), id] as const,
  multiple: (ids: number[]) => [...locationKeys.all, "multiple", ids] as const,
};

export function useLocations(filters: LocationFilters) {
  return useQuery({
    queryKey: locationKeys.list(filters),
    queryFn: () => locationService.getAll(filters),
  });
}

export function useLocation(id: number) {
  return useQuery({
    queryKey: locationKeys.detail(id),
    queryFn: () => locationService.getById(id),
    enabled: id > 0,
  });
}

export function useMultipleLocations(ids: number[]) {
  return useQuery({
    queryKey: locationKeys.multiple(ids),
    queryFn: () => locationService.getMultiple(ids),
    enabled: ids.length > 0,
  });
}

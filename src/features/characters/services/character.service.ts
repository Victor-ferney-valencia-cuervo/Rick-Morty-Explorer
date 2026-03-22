import { apiFetch } from "@/shared/utils/api-client";
import {
  CharacterSchema,
  CharactersResponseSchema,
  type Character,
  type CharacterFilters,
  type CharactersResponse,
} from "../schemas/character.schema";

export const characterService = {
  async getAll(filters: CharacterFilters): Promise<CharactersResponse> {
    const raw = await apiFetch("/character", {
      ...filters,
      page: filters.page,
    });
    return CharactersResponseSchema.parse(raw);
  },

  async getById(id: number): Promise<Character> {
    const raw = await apiFetch(`/character/${id}`);
    return CharacterSchema.parse(raw);
  },

  async getMultiple(ids: number[]): Promise<Character[]> {
    if (ids.length === 0) return [];
    const raw = await apiFetch(`/character/${ids.join(",")}`);
    // API returns single object when only one ID
    const data = Array.isArray(raw) ? raw : [raw];
    return data.map((item) => CharacterSchema.parse(item));
  },
};

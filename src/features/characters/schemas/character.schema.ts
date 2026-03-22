import { z } from "zod";
import { PaginatedResponseSchema } from "@/shared/types/api";

export const CharacterStatusSchema = z.enum(["Alive", "Dead", "unknown"]);
export const CharacterGenderSchema = z.enum(["Female", "Male", "Genderless", "unknown"]);

export const CharacterOriginSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export const CharacterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: CharacterStatusSchema,
  species: z.string(),
  type: z.string(),
  gender: CharacterGenderSchema,
  origin: CharacterOriginSchema,
  location: CharacterOriginSchema,
  image: z.string().url(),
  episode: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
});

export const CharactersResponseSchema = PaginatedResponseSchema(CharacterSchema);

export const CharacterFiltersSchema = z.object({
  name: z.string().optional(),
  status: CharacterStatusSchema.optional(),
  species: z.string().optional(),
  type: z.string().optional(),
  gender: CharacterGenderSchema.optional(),
  page: z.number().optional(),
});

export type Character = z.infer<typeof CharacterSchema>;
export type CharacterStatus = z.infer<typeof CharacterStatusSchema>;
export type CharacterGender = z.infer<typeof CharacterGenderSchema>;
export type CharacterFilters = z.infer<typeof CharacterFiltersSchema>;
export type CharactersResponse = z.infer<typeof CharactersResponseSchema>;

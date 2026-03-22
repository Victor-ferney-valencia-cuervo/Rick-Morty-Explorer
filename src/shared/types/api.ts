import { z } from "zod";

export const PaginationInfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().nullable(),
  prev: z.string().nullable(),
});

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    info: PaginationInfoSchema,
    results: z.array(itemSchema),
  });

export type PaginationInfo = z.infer<typeof PaginationInfoSchema>;
export type PaginatedResponse<T> = {
  info: PaginationInfo;
  results: T[];
};

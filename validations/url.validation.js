import { z } from "zod"

export const createShortenUrlPostRequestBodySchema = z.object({
    url: z.string().url().max(55),
    code: z.string().max(55).optional()
})

export const updateShortenUrlPatchRequestBodySchema = createShortenUrlPostRequestBodySchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided"
  );

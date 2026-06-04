import { z } from "zod"

export const createShortenUrlPostRequestBodySchema = z.object({
    url: z.string().max(55),
    code: z.string().max(55).optional()
})
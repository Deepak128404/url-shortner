import { z } from "zod";

export const signupPostRequestBodySchema = z.object({
    firstName: z.string().min(3).max(55),
    lastName: z.string().max(55).optional(),
    email: z.string().email().max(255),
    password: z.string() // add regex later-on
})

export const loginPostRequestBodySchema = z.object({
    email: z.string().email().max(255),
    password: z.string() 
})
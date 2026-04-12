import {z} from "zod";

export const signinSchema = z.object({
    email: z
    .email("Please provide a valid email address"),
    password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password must be at most 100 characters long")
})
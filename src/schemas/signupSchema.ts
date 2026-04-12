import {z} from "zod";

export const usernameValidationSchema = z
.string()
.min(3, "Username must be at least 3 characters long")
.max(20, "Username must be at most 20 characters long")
.regex(/^[a-zA-Z0-9]+$/, "Username can only contain letters and numbers");

export const signupSchema = z.object({
    username: usernameValidationSchema,

    email: z.string()
    .regex(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please use a valid email address"),

    password: z.string()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password must be at most 100 characters long")
})
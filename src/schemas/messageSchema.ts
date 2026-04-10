import {z} from "zod";

export const messageSchema = z.object({
   message: z
   .string()
   .min(10, "Message must be at least 10 characters long")
   .max(750, "Message must be at most 750 characters long")
})
import { z } from "zod";

// What a contact message must look like before it is stored.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message")
    .max(2000, "Message is too long (2000 characters max)"),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200).optional().default(""),
});

export type ContactInput = z.input<typeof contactSchema>;

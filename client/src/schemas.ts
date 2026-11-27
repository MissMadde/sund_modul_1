import { z } from "zod";

export const bookFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  genre: z.string().trim().min(1, "Genre is required"),
  published_year: z.coerce
    .number()
    .int("Published year must be a whole number")
    .min(1000, "Published year must be at least 1000")
    .max(new Date().getFullYear(), "Published year cannot be in the future"),
  author_id: z.coerce.number().int().positive("Choose an author"),
});

export type BookFormData = z.infer<typeof bookFormSchema>;
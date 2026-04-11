import { z } from 'zod';

export const postSchema = z.object({
  title: z.string().min(5, 'O título deve ter pelo menos 5 caracteres'),
  content: z.string().min(10, 'O conteúdo deve ter pelo menos 10 caracteres'),
});

export type PostFormValues = z.infer<typeof postSchema>;
export type CreatePostFormValues = PostFormValues;

import { z } from 'zod';

export const commentSchema = z.object({
  content: z.string().min(1, 'O comentário não pode estar vazio'),
  postId: z.string(),
});

export type CommentFormValues = z.infer<typeof commentSchema>;

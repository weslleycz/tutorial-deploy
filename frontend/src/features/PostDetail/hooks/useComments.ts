import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../../lib/api';
import { message } from 'antd';
import type { Comment, DeleteCommentParams } from '../../../types';
import type { CommentFormValues } from '../schemas/comment.schema';

export const commentKeys = {
  byPost: (postId: string) => ['comments', postId] as const,
};

export function useComments(postId: string) {
  return useQuery<Comment[], Error>({
    queryKey: commentKeys.byPost(postId),
    queryFn: async () => {
      const { data } = await api.get<Comment[]>(`/comments/post/${postId}`);
      return data;
    },
    enabled: !!postId,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation<Comment, Error, CommentFormValues>({
    mutationFn: async (values) => {
      const { data } = await api.post<Comment>('/comments', values);
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPost(variables.postId),
      });
      message.success('Sua resposta foi enviada!');
    },
    onError: () => {
      message.error('Não foi possível enviar sua resposta');
    }
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, DeleteCommentParams>({
    mutationFn: async ({ id }) => {
      await api.delete(`/comments/${id}`);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPost(variables.postId),
      });
      message.success('Resposta removida');
    },
    onError: () => {
      message.error('Erro ao remover resposta');
    }
  });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { message } from 'antd';
import type { Post, PostFormValues, DeleteCommentParams } from '../types';

// ─── Query Keys ────────────────────────────────────────────────────────────────

export const postKeys = {
  all: ['posts'] as const,
  detail: (id: string) => ['post', id] as const,
};

// ─── usePosts ──────────────────────────────────────────────────────────────────

export function usePosts() {
  return useQuery<Post[], Error>({
    queryKey: postKeys.all,
    queryFn: async () => {
      const { data } = await api.get<Post[]>('/posts');
      return data;
    },
  });
}

// ─── usePost ───────────────────────────────────────────────────────────────────

export function usePost(id: string) {
  return useQuery<Post, Error>({
    queryKey: postKeys.detail(id),
    queryFn: async () => {
      const { data } = await api.get<Post>(`/posts/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

// ─── useCreatePost ─────────────────────────────────────────────────────────────

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation<Post, Error, PostFormValues>({
    mutationFn: async (values) => {
      const { data } = await api.post<Post>('/posts', values);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      message.success('Sua postagem foi publicada!');
    },
    onError: () => {
      message.error('Falha ao publicar postagem');
    }
  });
}

// ─── useDeletePost ─────────────────────────────────────────────────────────────

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: async (id) => {
      await api.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
      message.success('Postagem removida');
    },
    onError: () => {
      message.error('Não foi possível excluir a postagem');
    }
  });
}

// ─── useToggleLike ─────────────────────────────────────────────────────────────

export function useToggleLike() {
  const queryClient = useQueryClient();

  return useMutation<Post, Error, string, { previousPosts: Post[] | undefined }>({
    mutationFn: async (id) => {
      const { data } = await api.post<Post>(`/posts/${id}/like`);
      return data;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: postKeys.all });

      const previousPosts = queryClient.getQueryData<Post[]>(postKeys.all);

      queryClient.setQueryData<Post[]>(postKeys.all, (old) => {
        if (!old) return old;

        const userString = localStorage.getItem('user');
        const currentUser = userString
          ? (JSON.parse(userString) as { id: string })
          : null;

        return old.map((post) => {
          if (post.id !== id || !currentUser) return post;

          const hasLiked = post.likedByIds?.includes(currentUser.id) ?? false;
          const newLikedByIds = hasLiked
            ? (post.likedByIds ?? []).filter((uid) => uid !== currentUser.id)
            : [...(post.likedByIds ?? []), currentUser.id];

          return {
            ...post,
            likesCount: newLikedByIds.length,
            likedByIds: newLikedByIds,
          };
        });
      });

      return { previousPosts };
    },
    onError: (_err, _id, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData<Post[]>(postKeys.all, context.previousPosts);
      }
      message.error('Erro ao processar sua curtida');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: postKeys.all });
    },
  });
}


// Re-export DeleteCommentParams so callers don't need to import from types directly
export type { DeleteCommentParams };

// ─── Base Entities ─────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  author?: User;
  comments?: Comment[];
  likesCount?: number;
  likedByIds?: string[];
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author?: User;
  post?: { id: string };
}

// ─── API Response Types ────────────────────────────────────────────────────────

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  error?: string;
}

export interface MessageResponse {
  message: string;
}

// ─── Form / Mutation Input Types ───────────────────────────────────────────────

/** Used by useLogin / useRegister hooks */
export interface AuthFormValues {
  email: string;
  password?: string;
  name?: string;
  confirmPassword?: string;
}

/** Used by useCreatePost hook */
export interface PostFormValues {
  title: string;
  content: string;
}

/** Used by useCreateComment / useDeleteComment hooks */
export interface CommentFormValues {
  content: string;
  postId: string;
}

export interface DeleteCommentParams {
  id: string;
  postId: string;
}

// ─── UI / Misc Types ───────────────────────────────────────────────────────────

export type EditorMode = 'edit' | 'live' | 'preview';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface UseSessionReturn {
  user: SessionUser | null;
  isAuthenticated: boolean;
}

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { message } from 'antd';
import { AxiosError } from 'axios';
import { api } from '../lib/api';
import type {
  AuthFormValues,
  AuthResponse,
  SessionUser,
  UseSessionReturn,
  ApiError,
} from '../types';

export function useLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, Error, Pick<AuthFormValues, 'email' | 'password'>>({
    mutationFn: async (values) => {
      const { data } = await api.post<AuthResponse>('/auth/login', values);
      return data;
    },
    onSuccess: (data) => {
      Cookies.set('access_token', data.access_token, { secure: true, sameSite: 'strict' });
      Cookies.set('refresh_token', data.refresh_token, { secure: true, sameSite: 'strict' });
      localStorage.setItem('user', JSON.stringify(data.user));
      queryClient.setQueryData(['session'], { user: data.user, isAuthenticated: true });
      message.success('Bem-vindo de volta!');
      navigate({ to: '/' });
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        const apiError = error.response?.data as ApiError;
        message.error(apiError?.message || 'Falha no login. Verifique suas credenciais.');
      }
    }
  });
}


export function useRegister() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation<AuthResponse, Error, AuthFormValues>({
    mutationFn: async (values) => {
      const { confirmPassword: _, ...submitData } = values;
      const { data } = await api.post<AuthResponse>('/auth/register', submitData);
      return data;
    },
    onSuccess: (data) => {
      Cookies.set('access_token', data.access_token, { secure: true, sameSite: 'strict' });
      Cookies.set('refresh_token', data.refresh_token, { secure: true, sameSite: 'strict' });
      localStorage.setItem('user', JSON.stringify(data.user));
      queryClient.setQueryData(['session'], { user: data.user, isAuthenticated: true });
      message.success('Bem-vindo à nossa comunidade!');
      navigate({ to: '/' });
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        const apiError = error.response?.data as ApiError;
        message.error(apiError?.message || 'Falha ao criar conta. Tente novamente.');
      }
    }
  });
}

export function useLogout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return () => {
    Cookies.remove('access_token');
    Cookies.remove('refresh_token');
    localStorage.removeItem('user');
    queryClient.clear();
    navigate({ to: '/login' });
  };
}


export function useSession(): UseSessionReturn {
  const navigate = useNavigate();

  const token = Cookies.get('access_token');
  let user: SessionUser | null = null;

  const userData = localStorage.getItem('user');
  if (userData) {
    try {
      user = JSON.parse(userData) as SessionUser;
    } catch {
      // ignore malformed JSON
    }
  }

  if (!user && token) {
    try {
      const payloadBase64 = token.split('.')[1];
      const payload = JSON.parse(atob(payloadBase64)) as Record<string, string>;
      const id = payload['sub'] ?? payload['id'] ?? payload['userId'];
      if (id) {
        user = { id, name: 'Usuário', email: '' };
      }
    } catch {
      // ignore decode errors
    }
  }

  useEffect(() => {
    if (!token) {
      navigate({ to: '/login' });
    }
  }, [token, navigate]);

  return { user, isAuthenticated: !!token };
}

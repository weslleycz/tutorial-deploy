import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { message } from 'antd';
import { AxiosError } from 'axios';
import { api } from '../../../lib/api';
import { 
  forgotPasswordEmailSchema, 
  forgotPasswordCodeSchema, 
  resetPasswordSchema 
} from '../schemas/auth.schema';
import type { 
  ForgotPasswordEmailValues, 
  ForgotPasswordCodeValues, 
  ResetPasswordFormValues 
} from '../schemas/auth.schema';
import type { MessageResponse, ApiError } from '../../../types';

async function requestResetCode(email: string) {
  const { data } = await api.post<MessageResponse>('/auth/forgot-password', { email });
  return data;
}

async function validateResetCode(email: string, code: string) {
  const { data } = await api.post<MessageResponse>('/auth/validate-code', { email, code });
  return data;
}

async function resetUserPassword(email: string, code: string, password: string) {
  const { data } = await api.post<MessageResponse>('/auth/reset-password', { email, code, password });
  return data;
}

export function useForgotPasswordFlow() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  const requestMutation = useMutation({
    mutationFn: (values: ForgotPasswordEmailValues) => {
      forgotPasswordEmailSchema.parse(values);
      return requestResetCode(values.email);
    },
    onSuccess: (_, values) => {
      setEmail(values.email);
      setCurrentStep(1);
      message.success('Código enviado! Verifique seu e-mail.');
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        const apiError = error.response?.data as ApiError;
        message.error(apiError?.message || 'Erro ao enviar código');
      }
    }
  });

  const validateMutation = useMutation({
    mutationFn: (values: ForgotPasswordCodeValues) => {
      forgotPasswordCodeSchema.parse(values);
      return validateResetCode(email, values.code);
    },
    onSuccess: (_, values) => {
      setCode(values.code);
      setCurrentStep(2);
      message.success('Código validado com sucesso!');
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        const apiError = error.response?.data as ApiError;
        message.error(apiError?.message || 'Código inválido ou expirado');
      }
    }
  });

  const resetMutation = useMutation({
    mutationFn: (values: ResetPasswordFormValues) => {
      resetPasswordSchema.parse(values);
      return resetUserPassword(email, code, values.newPassword);
    },
    onSuccess: () => {
      message.success('Senha redefinida! Você já pode entrar.');
      setTimeout(() => {
        navigate({ to: '/login' });
      }, 1500);
    },
    onError: (error) => {
      if (error instanceof AxiosError) {
        const apiError = error.response?.data as ApiError;
        message.error(apiError?.message || 'Erro ao redefinir senha');
      }
    }
  });

  return {
    currentStep,
    email,
    setCurrentStep,
    requestResetCode: requestMutation.mutate,
    validateCode: validateMutation.mutate,
    resetPassword: resetMutation.mutate,
    isRequesting: requestMutation.isPending,
    isValidating: validateMutation.isPending,
    isResetting: resetMutation.isPending,
  };
}

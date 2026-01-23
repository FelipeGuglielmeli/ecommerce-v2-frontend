'use client';

import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { LoginCredentials, RegisterData } from '../types';

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      authService.logout();
    },
  });
}

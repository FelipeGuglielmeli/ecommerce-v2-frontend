'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cartService } from '../services/cart.service';
import { AddItemRequest, UpdateItemRequest, RemoveItemRequest } from '../types';

export function useCart(cartId: string | null) {
  return useQuery({
    queryKey: ['cart', cartId],
    queryFn: () => cartService.getCart(cartId!),
    enabled: !!cartId,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddItemRequest) => cartService.addItem(data),
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart', cart.id], cart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateItemRequest) => cartService.updateItem(data),
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart', cart.id], cart);
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RemoveItemRequest) => cartService.removeItem(data),
    onSuccess: (cart) => {
      queryClient.setQueryData(['cart', cart.id], cart);
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cartId: string) => cartService.clearCart(cartId),
    onSuccess: (_, cartId) => {
      queryClient.removeQueries({ queryKey: ['cart', cartId] });
    },
  });
}

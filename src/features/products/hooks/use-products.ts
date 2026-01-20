'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productService } from '../services/product.service';
import { CreateProduct, ProductQueryParams } from '../types';

export function useProducts(params?: ProductQueryParams) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getAll(params),
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => productService.getById(id.toString()),
    enabled: id !== undefined && id !== null
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProduct) => productService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useCreateProductBatch() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProduct[]) => productService.createProductBatch(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

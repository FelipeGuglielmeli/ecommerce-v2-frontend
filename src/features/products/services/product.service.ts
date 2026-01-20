import { api } from '@/lib/axios';
import {CreateProduct, Product, ProductListResponse, ProductQueryParams} from '../types';

export const productService = {
  async getAll(params?: ProductQueryParams): Promise<ProductListResponse> {
    const response = await api.get<ProductListResponse>('/product', { params });
    return response.data;
  },

  async getById(id: string): Promise<Product> {
    const response = await api.get<Product>(`/product/${id}`);
    return response.data;
  },

  async createProduct(data: CreateProduct): Promise<Product> {
    const response = await api.post<Product>(`/product/create`, data);
    return response.data;
  },

  async createProductBatch(data: CreateProduct[]): Promise<Product[]> {
    const response = await api.post<Product[]>(`/product/batch`, data);
    return response.data;
  }
};

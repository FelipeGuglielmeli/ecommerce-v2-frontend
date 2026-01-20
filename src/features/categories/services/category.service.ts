 import { api } from '@/lib/axios';
import { Category, CreateCategory } from '../types';

export const categoryService = {
  async getAll(): Promise<Category[]> {
    const response = await api.get<Category[]>('/category');
    return response.data;
  },

  async create(data: CreateCategory): Promise<Category> {
    const response = await api.post<Category>(`/category/create`, data);
    return response.data;
  },
};

import { api } from '@/lib/axios';
import { Cart, AddItemRequest, UpdateItemRequest, RemoveItemRequest } from '../types';

export const cartService = {
  async addItem(data: AddItemRequest): Promise<Cart> {
    const response = await api.post<Cart>('/cart/add-item', data);
    return response.data;
  },

  async getCart(cartId: string): Promise<Cart> {
    const response = await api.get<Cart>(`/cart/${cartId}`);
    return response.data;
  },

  async updateItem(data: UpdateItemRequest): Promise<Cart> {
    const response = await api.put<Cart>('/cart/update-item', data);
    return response.data;
  },

  async removeItem(data: RemoveItemRequest): Promise<Cart> {
    const response = await api.delete<Cart>('/cart/remove-item', {
      data,
    });
    return response.data;
  },

  async clearCart(cartId: string): Promise<void> {
    await api.delete(`/cart/${cartId}/clear`);
  },
};

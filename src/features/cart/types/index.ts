export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Cart {
  id: string;
  userId: string | null;
  totalPrice: number;
  freightPrice: number;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export interface AddItemRequest {
  cartId?: string;
  productId: number;
  quantity: number;
}

export interface UpdateItemRequest {
  cartId: string;
  itemId: number;
  quantity: number;
}

export interface RemoveItemRequest {
  cartId: string;
  itemId: number;
}

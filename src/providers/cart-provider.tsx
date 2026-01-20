'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { setCookie, parseCookies, destroyCookie } from 'nookies';
import { Cart } from '@/features/cart/types';
import { useCart, useAddToCart } from '@/features/cart/hooks/use-cart';

interface CartContextData {
  cartId: string | null;
  cart: Cart | undefined;
  isLoading: boolean;
  itemCount: number;
  addToCart: (productId: number, quantity: number) => Promise<void>;
  isAddingToCart: boolean;
  clearCartData: () => void;
}

const CartContext = createContext<CartContextData>({} as CartContextData);

const CART_ID_COOKIE = 'cartId';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cartId, setCartId] = useState<string | null>(null);

  // Carrega o cartId do cookie na inicializacao
  useEffect(() => {
    const cookies = parseCookies();
    const storedCartId = cookies[CART_ID_COOKIE];
    if (storedCartId) {
      setCartId(storedCartId);
    }
  }, []);

  // Query para buscar o carrinho atual
  const { data: cart, isLoading } = useCart(cartId);

  // Mutation para adicionar item
  const addToCartMutation = useAddToCart();

  // Funcao para salvar cartId no cookie
  const saveCartIdToCookie = useCallback((id: string) => {
    setCookie(null, CART_ID_COOKIE, id, {
      maxAge: COOKIE_MAX_AGE,
      path: '/',
      sameSite: 'lax',
    });
    setCartId(id);
  }, []);

  // Funcao para limpar o carrinho (usado apos finalizar compra)
  const clearCartData = useCallback(() => {
    destroyCookie(null, CART_ID_COOKIE, { path: '/' });
    setCartId(null);
  }, []);

  // Funcao para adicionar ao carrinho
  const addToCart = useCallback(async (productId: number, quantity: number) => {
    // Verifica se existe cartId no cookie antes de enviar
    const cookies = parseCookies();
    const currentCartId = cookies[CART_ID_COOKIE] || cartId;

    const result = await addToCartMutation.mutateAsync({
      cartId: currentCartId || undefined,
      productId,
      quantity,
    });

    // Se for um novo carrinho ou cartId diferente, salva no cookie
    if (result.id && result.id !== currentCartId) {
      saveCartIdToCookie(result.id);
    }
  }, [cartId, addToCartMutation, saveCartIdToCookie]);

  // Calcula a quantidade total de itens
  const itemCount = cart?.items.reduce((acc, item) => acc + item.quantity, 0) ?? 0;

  return (
    <CartContext.Provider
      value={{
        cartId,
        cart,
        isLoading,
        itemCount,
        addToCart,
        isAddingToCart: addToCartMutation.isPending,
        clearCartData,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}

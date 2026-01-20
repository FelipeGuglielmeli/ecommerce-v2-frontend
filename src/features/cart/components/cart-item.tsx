'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../types';
import { useUpdateCartItem, useRemoveCartItem } from '../hooks/use-cart';
import { useCartContext } from '@/providers/cart-provider';
import { useProduct } from '@/features/products/hooks/use-products';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { cartId } = useCartContext();
  const { data: product } = useProduct(item.productId);
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveCartItem();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (!cartId || newQuantity < 1) return;
    updateMutation.mutate({
      cartId,
      itemId: item.id,
      quantity: newQuantity,
    });
  };

  const handleRemove = () => {
    if (!cartId) return;
    removeMutation.mutate({
      cartId,
      itemId: item.id,
    });
  };

  const isUpdating = updateMutation.isPending || removeMutation.isPending;

  return (
    <div className="p-4 bg-white border rounded-lg">
      {/* Layout mobile: empilhado */}
      <div className="flex gap-4">
        {/* Imagem do produto */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center">
          {product?.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover rounded"
            />
          ) : (
            <span className="text-gray-400 text-xs">Sem imagem</span>
          )}
        </div>

        {/* Informacoes e acoes */}
        <div className="flex-1 min-w-0">
          {/* Nome e botao remover */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-medium text-gray-900 line-clamp-2 sm:truncate">
                {product?.name || `Produto #${item.productId}`}
              </h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {formatPrice(item.price)} cada
              </p>
            </div>
            <button
              onClick={handleRemove}
              disabled={isUpdating}
              className="p-1.5 text-red-500 hover:bg-red-50 rounded flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Remover item"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>

          {/* Quantidade e subtotal */}
          <div className="flex items-center justify-between mt-3 gap-4">
            {/* Controle de quantidade */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => handleUpdateQuantity(item.quantity - 1)}
                disabled={isUpdating || item.quantity <= 1}
                className="p-1.5 sm:p-2 rounded border hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Diminuir quantidade"
              >
                <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <span className="w-8 text-center font-medium text-sm sm:text-base">
                {item.quantity}
              </span>
              <button
                onClick={() => handleUpdateQuantity(item.quantity + 1)}
                disabled={isUpdating}
                className="p-1.5 sm:p-2 rounded border hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Aumentar quantidade"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>

            {/* Subtotal */}
            <p className="font-semibold text-gray-900 text-sm sm:text-base">
              {formatPrice(item.subtotal)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

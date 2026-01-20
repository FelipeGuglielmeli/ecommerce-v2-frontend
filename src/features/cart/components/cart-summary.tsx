'use client';

import { useCartContext } from '@/providers/cart-provider';

export function CartSummary() {
  const { cart } = useCartContext();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  if (!cart) return null;

  const subtotal = cart.totalPrice - cart.freightPrice;

  return (
    <div className="bg-white border rounded-lg p-4 sm:p-6">
      <h2 className="text-base sm:text-lg font-semibold mb-4">Resumo do Pedido</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Frete</span>
          <span>
            {cart.freightPrice > 0 ? formatPrice(cart.freightPrice) : 'A calcular'}
          </span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-base font-semibold">
          <span>Total</span>
          <span className="text-blue-600">{formatPrice(cart.totalPrice)}</span>
        </div>
      </div>

      <button className="w-full mt-5 sm:mt-6 py-2.5 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base">
        Finalizar Compra
      </button>

      <p className="text-xs text-gray-500 text-center mt-3">
        Frete calculado na finalizacao
      </p>
    </div>
  );
}

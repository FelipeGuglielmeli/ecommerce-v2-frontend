'use client';

import Link from 'next/link';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartItem } from '@/features/cart/components/cart-item';
import { CartSummary } from '@/features/cart/components/cart-summary';
import { useCartContext } from '@/providers/cart-provider';

export default function CartPage() {
  const { cart, isLoading, cartId } = useCartContext();

  const hasItems = cart && cart.items.length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-6 sm:py-8">
        {/* Breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm sm:text-base text-gray-600 hover:text-gray-900 mb-4 sm:mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Continuar comprando
        </Link>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
          Meu Carrinho
        </h1>

        {isLoading && cartId ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          </div>
        ) : !hasItems ? (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center px-4">
            <ShoppingCart className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mb-4" />
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              Seu carrinho esta vazio
            </h2>
            <p className="text-sm sm:text-base text-gray-500 mb-6">
              Adicione produtos para comecar suas compras
            </p>
            <Link
              href="/"
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm sm:text-base"
            >
              Ver Produtos
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Lista de itens */}
            <div className="flex-1 space-y-3 sm:space-y-4 order-1">
              {cart.items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Resumo - em mobile fica embaixo, em desktop fica ao lado */}
            <div className="w-full lg:w-80 xl:w-96 order-2">
              <div className="lg:sticky lg:top-4">
                <CartSummary />
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

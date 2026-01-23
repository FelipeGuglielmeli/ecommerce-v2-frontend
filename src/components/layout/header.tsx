'use client';

import { Home, ShoppingCart, User, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useCartContext } from '@/providers/cart-provider';
import { useAuthContext } from '@/providers/auth-provider';

export function Header() {
  const { itemCount } = useCartContext();
  const { isAuthenticated, user, openAuthModal, logout } = useAuthContext();

  return (
    <header className="w-full">
      {/* Top bar with navigation icons */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Home */}
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-800 hover:text-blue-600 transition-colors"
            >
              <Home className="w-6 h-6" />
              <span className="font-bold text-xl hidden sm:block">E-Commerce</span>
            </Link>

            {/* Search bar - optional placeholder for future */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <span className="hidden sm:block text-sm font-medium text-gray-600">
                    Ola, {user?.name?.split(' ')[0] || 'Usuario'}
                  </span>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                    title="Sair"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={openAuthModal}
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                  title="Entrar"
                >
                  <User className="w-6 h-6" />
                  <span className="hidden sm:block text-sm font-medium">Entrar</span>
                </button>
              )}

              <Link
                href="/cart"
                className="relative flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-gray-100"
                title="Carrinho"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="hidden sm:block text-sm font-medium">Carrinho</span>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600">
        {/* Placeholder for future banner image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              Bem-vindo ao E-Commerce
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl opacity-90 drop-shadow">
              Encontre os melhores produtos com os melhores precos
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

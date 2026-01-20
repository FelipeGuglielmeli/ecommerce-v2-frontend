'use client';

import { useState } from 'react';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '../types';
import { useCartContext } from '@/providers/cart-provider';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isAddingToCart } = useCartContext();
  const [justAdded, setJustAdded] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, 1);
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error);
    }
  };

  const imageUrl = product.images && product.images.length > 0 ? product.images[0] : null;

  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-lg transition-shadow">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded mb-3"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded mb-3 flex items-center justify-center">
          <span className="text-gray-400">Sem imagem</span>
        </div>
      )}

      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>

      <p className="text-gray-600 text-sm mb-3 line-clamp-3">
        {product.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-blue-600">
          {formatPrice(product.price)}
        </span>

        <div className="text-sm text-gray-500">
          {product.stockQuantity > 0 ? (
            <span className="text-green-600">Em estoque ({product.stockQuantity})</span>
          ) : (
            <span className="text-red-600">Esgotado</span>
          )}
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={product.stockQuantity === 0 || isAddingToCart}
        className={`w-full mt-4 py-2 px-4 rounded font-medium transition-colors flex items-center justify-center gap-2 ${
          justAdded
            ? 'bg-green-500 text-white'
            : product.stockQuantity > 0
            ? 'bg-blue-500 text-white hover:bg-blue-600 disabled:bg-blue-400'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {justAdded ? (
          <>
            <Check className="w-5 h-5" />
            Adicionado!
          </>
        ) : isAddingToCart ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Adicionando...
          </>
        ) : product.stockQuantity > 0 ? (
          <>
            <ShoppingCart className="w-5 h-5" />
            Adicionar ao Carrinho
          </>
        ) : (
          'Indisponivel'
        )}
      </button>
    </div>
  );
}

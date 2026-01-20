'use client';

import { useProducts } from '../hooks/use-products';
import { ProductCard } from './product-card';

interface ProductListProps {
  categoryId?: number;
}

export function ProductList({ categoryId }: ProductListProps) {
  const { data, isLoading, error } = useProducts(
    categoryId ? { categoryId } : undefined
  );

  const products = data?.content || [];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white border rounded-lg p-4">
            <div className="w-full h-48 bg-gray-200 rounded mb-3 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded mb-3 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-lg">Erro ao carregar produtos</p>
        <p className="text-gray-500 text-sm mt-2">
          Tente novamente mais tarde
        </p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Nenhum produto encontrado</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

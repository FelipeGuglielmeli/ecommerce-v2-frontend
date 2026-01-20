'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CategoryNav } from '@/features/categories/components/category-nav';
import { ProductList } from '@/features/products/components/product-list';

export default function Home() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header with banner */}
      <Header />

      {/* Category navigation */}
      <CategoryNav
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={setSelectedCategoryId}
      />

      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {selectedCategoryId ? 'Produtos da Categoria' : 'Todos os Produtos'}
          </h2>
          <p className="text-gray-600">
            Explore nosso catalogo de produtos
          </p>
        </div>

        <ProductList categoryId={selectedCategoryId} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

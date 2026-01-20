'use client';

import { useCategories } from '../hooks/use-categories';

interface CategoryNavProps {
  selectedCategoryId?: number;
  onSelectCategory: (categoryId: number | undefined) => void;
}

export function CategoryNav({ selectedCategoryId, onSelectCategory }: CategoryNavProps) {
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <nav className="bg-gray-100 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 py-3 overflow-x-auto">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-9 w-24 bg-gray-200 rounded-full animate-pulse flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </nav>
    );
  }

  if (error) {
    return (
      <nav className="bg-gray-100 border-b">
        <div className="container mx-auto px-4 py-3">
          <p className="text-red-500 text-sm">Erro ao carregar categorias</p>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-gray-100 border-b sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
          {/* All products button */}
          <button
            onClick={() => onSelectCategory(undefined)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
              !selectedCategoryId
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
            }`}
          >
            Todos
          </button>

          {/* Category buttons */}
          {categories?.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${
                selectedCategoryId === category.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-200 border border-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

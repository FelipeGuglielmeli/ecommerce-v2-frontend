export interface Product {
  id: number;
  code: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  categoryIds: number[];
  stockQuantity: number;
  active: boolean;
}

export interface ProductListResponse {
  content: Product[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

export interface CreateProduct {
  code: string;
  name: string;
  description: string;
  price: number;
  stockQuantity: number;
  images: string[];
  categoryIds: number[];
}

export interface ProductFilter {
  name?: string;
  code?: string;
  minPrice?: number;
  maxPrice?: number;
  categoryId?: number;
}

export interface ProductQueryParams extends ProductFilter {
  page?: number;
  size?: number;
  sort?: string;
  direction?: 'ASC' | 'DESC';
}

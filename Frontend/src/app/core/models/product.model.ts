export interface CategoryDto {
  id: number;
  name: string;
}

export interface ProductDto {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryName: string;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface CreateCategoryDto {
  name: string;
}

export interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

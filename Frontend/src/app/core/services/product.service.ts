import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ProductDto, CategoryDto, CreateProductDto, CreateCategoryDto, ApiResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private apiService: ApiService) {}

  getProducts(categoryId?: number): Observable<ProductDto[]> {
    const url = categoryId ? `products?categoryId=${categoryId}` : 'products';
    return this.apiService.get<ProductDto[]>(url);
  }
 getOwnerProducts(categoryId?: number): Observable<ProductDto[]> {
    const url = categoryId ? `products/my-products?categoryId=${categoryId}` : 'products/my-products';
    return this.apiService.get<ProductDto[]>(url);
  }

  getCategories(): Observable<CategoryDto[]> {
    return this.apiService.get<CategoryDto[]>('categories');
  }

  createProduct(product: CreateProductDto): Observable<ApiResponse<CreateProductDto>> {
    return this.apiService.post<ApiResponse<CreateProductDto>>('products', product);
  }

  createCategory(category: CreateCategoryDto): Observable<ApiResponse<CreateCategoryDto>> {
    return this.apiService.post<ApiResponse<CreateCategoryDto>>('categories', category);
  }
}

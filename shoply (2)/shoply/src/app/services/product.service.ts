import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Category, Product, ProductsResponse } from '../models/product';

const BASE_URL = 'https://dummyjson.com';

/** Acesso à API de produtos (DummyJSON). Todos os métodos são GET. */
@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  /** GET /products — lista paginada, com ordenação opcional. */
  getProducts(limit = 30, sortBy?: string, order: 'asc' | 'desc' = 'desc'): Observable<ProductsResponse> {
    let params = new HttpParams().set('limit', limit);
    if (sortBy) {
      params = params.set('sortBy', sortBy).set('order', order);
    }
    return this.http.get<ProductsResponse>(`${BASE_URL}/products`, { params });
  }

  /** GET /products/{id} — detalhe de um produto. */
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${BASE_URL}/products/${id}`);
  }

  /** GET /products/categories — lista de categorias. */
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${BASE_URL}/products/categories`);
  }

  /** GET /products/category/{slug} — produtos de uma categoria. */
  getByCategory(slug: string): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(`${BASE_URL}/products/category/${encodeURIComponent(slug)}`);
  }

  /** GET /products/search?q= — busca por texto. */
  search(query: string): Observable<ProductsResponse> {
    const params = new HttpParams().set('q', query);
    return this.http.get<ProductsResponse>(`${BASE_URL}/products/search`, { params });
  }
}

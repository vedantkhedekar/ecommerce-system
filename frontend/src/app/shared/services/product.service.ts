import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  environment
} from '../../../environments/environment';

import {
  Product
} from '../../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http =
    inject(HttpClient);

  private apiUrl =
    environment.apiUrl;

  // GET ALL PRODUCTS

  getProducts():
  Observable<Product[]> {

    return this.http.get<Product[]>(

      `${this.apiUrl}/products`
    );
  }

  // CREATE PRODUCT

  createProduct(
    data: FormData
  ): Observable<Product> {

    return this.http.post<Product>(

      `${this.apiUrl}/products`,

      data
    );
  }

  // DELETE PRODUCT

  deleteProduct(
    id: string
  ): Observable<any> {

    return this.http.delete(

      `${this.apiUrl}/products/${id}`
    );
  }
}
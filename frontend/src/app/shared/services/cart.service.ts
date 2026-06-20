import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment }
from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private http =
    inject(HttpClient);

  private apiUrl =
    environment.apiUrl;

  addToCart(
    productId: string
  ): Observable<any> {

    return this.http.post(

      `${this.apiUrl}/cart`,

      {
        productId
      }
    );
  }

  getCart(): Observable<any> {

    return this.http.get(

      `${this.apiUrl}/cart`
    );
  }

  removeFromCart(
    productId: string
  ): Observable<any> {

    return this.http.delete(

      `${this.apiUrl}/cart/${productId}`
    );
  }
}
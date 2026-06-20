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

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private http =
    inject(HttpClient);

  private apiUrl =
    environment.apiUrl;

  checkout(
    data: any
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/orders/checkout`,
      data
    );
  }

  getMyOrders():
  Observable<any> {

    return this.http.get(
      `${this.apiUrl}/orders/my-orders`
    );
  }

  getAllOrders():
  Observable<any> {

    return this.http.get(
      `${this.apiUrl}/orders`
    );
  }

  updateOrderStatus(
    orderId: string,
    status: string
  ): Observable<any> {

    return this.http.put(

      `${this.apiUrl}/orders/${orderId}`,

      {
        status
      }
    );
  }
}
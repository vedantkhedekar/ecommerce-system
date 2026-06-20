import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  OrderService
} from '../../../../shared/services/order.service';

@Component({
  selector: 'app-my-orders',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl:
    './my-orders.html',

  styleUrl:
    './my-orders.css'
})
export class MyOrders
implements OnInit {

  private orderService =
    inject(OrderService);

    private cdr =
  inject(ChangeDetectorRef);

  orders: any[] = [];

 ngOnInit(): void {

  this.orderService
    .getMyOrders()
    .subscribe({

      next: (response) => {

        this.orders =
          [...response];

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error(error);
      }
    });
}
}
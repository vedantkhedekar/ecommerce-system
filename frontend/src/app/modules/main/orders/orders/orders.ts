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
  FormsModule
} from '@angular/forms';

import {
  OrderService
} from '../../../../shared/services/order.service';

@Component({
  selector: 'app-orders',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './orders.html',

  styleUrl: './orders.css'
})
export class Orders
implements OnInit {

  private orderService =
    inject(OrderService);

    private cdr =
  inject(ChangeDetectorRef);

  orders: any[] = [];

  statuses = [

    'Pending',

    'Shipped',

    'Delivered',

    'Cancelled'
  ];

  ngOnInit(): void {

    this.loadOrders();
  }

  loadOrders(): void {

  this.orderService
    .getAllOrders()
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

  updateStatus(
    orderId: string,
    status: string
  ): void {

    this.orderService
      .updateOrderStatus(
        orderId,
        status
      )
      .subscribe({

        next: () => {

          alert(
            'Status Updated'
          );

          this.loadOrders();
        }
      });
  }
}
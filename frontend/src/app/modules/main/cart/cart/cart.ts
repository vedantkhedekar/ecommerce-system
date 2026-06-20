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
  RouterLink
} from '@angular/router';

import { CartService } from '../../../../shared/services/cart.service';
@Component({

  selector: 'app-cart',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink
  ],

  templateUrl: './cart.html',

  styleUrl: './cart.css'
})
export class Cart
implements OnInit {

 private cartService =
  inject(CartService);

  private cdr =
  inject(ChangeDetectorRef);

  cartItems: any[] = [];

  ngOnInit(): void {

    this.loadCart();
  }

  loadCart(): void {

    this.cartService
      .getCart()

      .subscribe({

        next: (response) => {

          this.cartItems =
            response?.items || [];
            this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(error);
        }
      });
  }

  removeItem(
    productId: string
  ): void {

    this.cartService

      .removeFromCart(
        productId
      )

      .subscribe({

        next: () => {

          this.loadCart();
        }
      });
  }
}
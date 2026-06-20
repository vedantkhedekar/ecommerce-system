import {
  Component,
  inject
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  OrderService
} from '../../../../shared/services/order.service';

@Component({

  selector: 'app-checkout',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl:
    './checkout.html',

  styleUrl:
    './checkout.css'
})
export class Checkout {

  private fb =
    inject(FormBuilder);

  private orderService =
    inject(OrderService);

  private router =
    inject(Router);

  checkoutForm =
    this.fb.group({

      fullName: [
        '',
        Validators.required
      ],

      phone: [
        '',
        Validators.required
      ],

      addressLine: [
        '',
        Validators.required
      ],

      city: [
        '',
        Validators.required
      ],

      state: [
        '',
        Validators.required
      ],

      pincode: [
        '',
        Validators.required
      ],

      paymentMethod: [
        'Cash On Delivery',
        Validators.required
      ]
    });

  placeOrder(): void {

    if (
      this.checkoutForm.invalid
    ) {
      return;
    }

    const form =
      this.checkoutForm.value;

    const payload = {

      address: {

        fullName:
          form.fullName,

        phone:
          form.phone,

        addressLine:
          form.addressLine,

        city:
          form.city,

        state:
          form.state,

        pincode:
          form.pincode
      },

      paymentMethod:
        form.paymentMethod
    };

    this.orderService
      .checkout(payload)

      .subscribe({

        next: () => {

          alert(
            'Order placed successfully'
          );

          this.router.navigate([
            '/main/products'
          ]);
        },

        error: (error) => {

          console.error(
            error
          );

          alert(
            'Failed to place order'
          );
        }
      });
  }
}
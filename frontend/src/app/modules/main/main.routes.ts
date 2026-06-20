import { Routes } from '@angular/router';

import { Main }
from './main/main';

import { Dashboard }
from './dashboard/dashboard/dashboard';

import { Products }
from './products/products/products';

import { Cart }
from './cart/cart/cart';

import { authGuard }
from '../../interceptors/auth.guard';

import { roleGuard }
from '../../interceptors/role.guard';

import { customerGuard }
from '../../interceptors/customer.guard';

import { Checkout }
from './checkout/checkout/checkout';

import { Orders }
from './orders/orders/orders';

import { MyOrders }
from './my-orders/my-orders/my-orders';

export const MAIN_ROUTES:
Routes = [

  {
    path: '',

    component: Main,

    canActivate: [
      authGuard
    ],

    children: [

      {
        path: 'dashboard',

        component: Dashboard,

        canActivate: [
          roleGuard
        ]
      },

      {
        path: 'products',

        component: Products,

        canActivate: [
          customerGuard
        ]
      },

      {
        path: 'cart',

        component: Cart,

        canActivate: [
          customerGuard
        ]
      },
      {
  path: 'checkout',

  component: Checkout,

  canActivate: [
    customerGuard
  ]
},
{
  path: 'orders',

  component: Orders,

  canActivate: [
    roleGuard
  ]
},
{
  path: 'my-orders',

  component: MyOrders,

  canActivate: [
    customerGuard
  ]
},

      {
        path: '',

        redirectTo: 'products',

        pathMatch: 'full'
      }
      
    ]
    
  }
  
];
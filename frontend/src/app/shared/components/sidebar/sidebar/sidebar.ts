import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  RouterModule
} from '@angular/router';

import {
  AuthService
} from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',

  standalone: true,

  imports: [
    CommonModule,
    RouterModule
  ],

  templateUrl: './sidebar.html',

  styleUrl: './sidebar.css'
})
export class Sidebar
implements OnInit {

  private authService =
    inject(AuthService);

  sidebarItems: any[] = [];

  ngOnInit(): void {

    const role =
      this.authService.getRole();

    // MANAGER

    if (role === 'manager') {

      this.sidebarItems = [

        {
          label: 'Dashboard',
          route: '/main/dashboard'
        },

        {
          label: 'Orders',
          route: '/main/orders'
        }
      ];
    }

    // CUSTOMER

    else {

      this.sidebarItems = [

        {
          label: 'Products',
          route: '/main/products'
        },

        {
          label: 'Cart',
          route: '/main/cart'
        },

        {
          label: 'My Orders',
          route: '/main/my-orders'
        }
      ];
    }
  }

  logout(): void {

    this.authService.logout();
  }
}
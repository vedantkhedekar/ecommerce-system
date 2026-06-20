import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';

import { AuthService }
from '../../../services/auth.service';

@Component({
  selector: 'app-header',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './header.html',

  styleUrl: './header.css'
})
export class Header {

  private authService =
    inject(AuthService);

  private router =
    inject(Router);

  logout(): void {

    this.authService.logout();

    this.router.navigate([
      '/auth/login'
    ]);
  }
}
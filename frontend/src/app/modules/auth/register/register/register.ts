import { Component, inject }
from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CommonModule }
from '@angular/common';

import { Router }
from '@angular/router';

import { AuthService }
from '../../../../shared/services/auth.service';

@Component({
  selector: 'app-register',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './register.html',

  styleUrl: './register.css'
})
export class Register {

  private fb =
    inject(FormBuilder);

  private authService =
    inject(AuthService);

  private router =
    inject(Router);

  loading = false;

  errorMessage = '';

  registerForm =
    this.fb.group({

      name: [
        '',
        Validators.required
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6)
        ]
      ],

      role: [
        'customer',
        Validators.required
      ]
    });

  onSubmit(): void {

    if (
      this.registerForm.invalid
    ) {

      return;
    }

    this.loading = true;

    this.authService
      .register(
        this.registerForm.value as any
      )

      .subscribe({

        next: () => {

          this.loading = false;

          this.router.navigate([
            '/auth/login'
          ]);
        },

        error: (error) => {

          console.error(error);

          this.errorMessage =
            'Registration failed';

          this.loading = false;
        }
      });
  }
}
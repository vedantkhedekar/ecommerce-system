import {
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  RouterModule
} from '@angular/router';

import {
  AuthService
} from '../../../../shared/services/auth.service';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'
})
export class Login {

  private fb =
    inject(FormBuilder);

  private authService =
    inject(AuthService);

  private router =
    inject(Router);

  loading = false;

  errorMessage = '';

  loginForm =
    this.fb.group({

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
      ]
    });

  onSubmit(): void {

    if (
      this.loginForm.invalid
    ) {

      this.loginForm
        .markAllAsTouched();

      return;
    }

    this.loading = true;

    this.errorMessage = '';

    this.authService
      .login(
        this.loginForm.value as any
      )

      .subscribe({

        next: (response) => {
          

          // SAVE TOKEN

          this.authService
            .saveToken(
              response.token
            );

          // SAVE ROLE

          this.authService
            .saveRole(
              response.role
            );

          // REDIRECT BASED ON ROLE

          if (
            response.role ===
            'manager'
          ) {

            this.router.navigate([
              '/main/dashboard'
            ]);

          } else {

            this.router.navigate([
              '/main/products'
            ]);
          }

          this.loading = false;
        },

        error: (error) => {

          console.error(error);

          this.errorMessage =

            error?.error?.message ||

            'Invalid email or password';

          this.loading = false;
        }
      });
  }
}
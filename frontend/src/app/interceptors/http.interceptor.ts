import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { inject } from '@angular/core';

import { AuthService }
from '../shared/services/auth.service';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { throwError } from 'rxjs';

export const httpInterceptor:
HttpInterceptorFn = (req, next) => {

  const authService =
    inject(AuthService);
  const router = inject(Router)

  const token =
    authService.getToken();

  if (token) {

    req = req.clone({

      setHeaders: {

        Authorization:
          `Bearer ${token}`
      }
    });
  }

   return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {

        // Clear auth data if needed
        authService.logout?.();

        // Redirect to login page
        router.navigate(['/auth/login']);
      }

      return throwError(() => error);
    })
  );
};
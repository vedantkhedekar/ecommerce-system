import { inject }
from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService }
from '../shared/services/auth.service';

export const customerGuard:
CanActivateFn = () => {

  const authService =
    inject(AuthService);

  const router =
    inject(Router);

  const role =
    authService.getRole();

  if (role !== 'customer') {

    router.navigate([
      '/auth/login'
    ]);

    return false;
  }

  return true;
};
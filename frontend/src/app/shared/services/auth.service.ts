import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Router
} from '@angular/router';

import {
  Observable
} from 'rxjs';

// Environment + Constants
import {
  environment
} from '../../../environments/environment';

import {
  API_ENDPOINTS
} from '../../constants/api-endpoints.constants';

import {
  LOCAL_STORAGE_KEYS
} from '../../constants/localstorage.constants';

// Interfaces
import {
  AuthResponse
} from '../../models/http.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Dependency Injection
  private http =
    inject(HttpClient);

  private router =
    inject(Router);

  // Base API URL
  private apiUrl =
    environment.apiUrl;

  /**
   * Authenticate existing users.
   */
  login(
    data: {
      email: string;
      password: string;
    }
  ): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(

      `${this.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`,

      data
    );
  }

  /**
   * Register new users.
   */
  register(
    data: any
  ): Observable<any> {

    return this.http.post(

      `${this.apiUrl}${API_ENDPOINTS.AUTH.REGISTER}`,

      data
    );
  }

  /**
   * Persist JWT token.
   */
  saveToken(
    token: string
  ): void {

    localStorage.setItem(

      LOCAL_STORAGE_KEYS.ACCESS_TOKEN,

      token
    );
  }

  /**
   * Persist user role.
   */
  saveRole(
    role: string
  ): void {

    localStorage.setItem(

      LOCAL_STORAGE_KEYS.USER_ROLE,

      role
    );
  }

  /**
   * Retrieve JWT token.
   */
  getToken():
  string | null {

    return localStorage.getItem(

      LOCAL_STORAGE_KEYS.ACCESS_TOKEN
    );
  }

  /**
   * Retrieve user role.
   */
  getRole():
  string {

    return (
      localStorage.getItem(
        LOCAL_STORAGE_KEYS.USER_ROLE
      ) || ''
    );
  }

  /**
   * Check authentication state.
   */
  isLoggedIn():
  boolean {

    return !!this.getToken();
  }

  /**
   * Check if current user is manager.
   */
  isManager():
  boolean {

    return this.getRole() === 'manager';
  }

  /**
   * Check if current user is customer.
   */
  isCustomer():
  boolean {

    return this.getRole() === 'customer';
  }

  /**
   * Clear session and redirect.
   */
  logout(): void {

    localStorage.clear();

    this.router.navigate([
      '/auth/login'
    ]);
  }
}
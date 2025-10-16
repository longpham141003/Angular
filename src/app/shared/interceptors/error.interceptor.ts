import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log('🚨 Error Interceptor caught:', error);

      if (error.status === 401) {
        console.log('🔐 Unauthorized - Logging out');
        authService.logout();
        router.navigate(['/login']);
      } else if (error.status === 403) {
        console.log('🚫 Forbidden access');
      } else if (error.status === 500) {
        console.log('💥 Server error');
      }

      // Re-throw error for component to handle
      return throwError(() => error);
    })
  );
};

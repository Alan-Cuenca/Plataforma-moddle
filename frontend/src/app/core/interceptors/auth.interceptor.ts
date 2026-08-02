/**
 * AuthInterceptor — Adjunta el JWT en cada request saliente.
 *
 * - Añade `Authorization: Bearer <token>` si el usuario tiene sesión.
 * - Captura errores 401 y redirige al login automáticamente.
 */
import { inject } from '@angular/core';
import type { HttpInterceptorFn } from '@angular/common/http';
import { HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  // Clonar el request añadiendo el header Authorization
  const authReq = token
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      })
    : req.clone({ withCredentials: true });

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 401 || error.status === 403) {
          authService.logout();
        }
      }
      return throwError(() => error);
    }),
  );
};

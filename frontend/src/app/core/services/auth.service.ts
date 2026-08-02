/**
 * Servicio de Autenticación.
 *
 * Gestiona el estado de la sesión (accessToken en memoria),
 * expone los métodos HTTP del módulo Auth y persiste
 * la información básica del usuario en localStorage.
 */
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface AuthUser {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  rol: string;
}

interface LoginResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: AuthUser;
  };
}

interface GenericResponse {
  success: boolean;
  message: string;
}

export interface RegisterInput {
  nombres: string;
  apellidos: string;
  email: string;
  password: string;
  cedula?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = '/api/auth';

  /** Access token en memoria (no en localStorage) por seguridad. */
  private accessToken: string | null = null;

  /** Signal reactivo con el usuario actual. */
  readonly currentUser = signal<AuthUser | null>(this.loadUserFromStorage());

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
  ) {}

  // ── Getters ────────────────────────────────────────────────────

  getAccessToken(): string | null {
    return this.accessToken;
  }

  isLoggedIn(): boolean {
    return this.accessToken !== null;
  }

  // ── Auth Endpoints ─────────────────────────────────────────────

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API}/login`, { email, password }, { withCredentials: true })
      .pipe(
        tap(res => {
          this.accessToken = res.data.accessToken;
          this.currentUser.set(res.data.user);
          localStorage.setItem('edu_user', JSON.stringify(res.data.user));
        }),
      );
  }

  logout(): void {
    this.accessToken = null;
    this.currentUser.set(null);
    localStorage.removeItem('edu_user');
    void this.router.navigate(['/auth/login']);
  }

  register(input: RegisterInput): Observable<GenericResponse> {
    return this.http.post<GenericResponse>(`${this.API}/register`, input);
  }

  sendVerificationEmail(email: string): Observable<GenericResponse> {
    return this.http.post<GenericResponse>(`${this.API}/send-verification`, { email });
  }

  verifyEmail(token: string): Observable<GenericResponse> {
    return this.http.get<GenericResponse>(`${this.API}/verify-email`, { params: { token } });
  }

  forgotPassword(email: string): Observable<GenericResponse> {
    return this.http.post<GenericResponse>(`${this.API}/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<GenericResponse> {
    return this.http.post<GenericResponse>(`${this.API}/reset-password`, { token, newPassword });
  }

  // ── Utils ──────────────────────────────────────────────────────

  private loadUserFromStorage(): AuthUser | null {
    try {
      const stored = localStorage.getItem('edu_user');
      return stored ? (JSON.parse(stored) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}

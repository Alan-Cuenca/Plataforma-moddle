import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ── Auth: sin layout (sin sidenav) ──────────────────────────────
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES),
  },

  // ── App principal: con layout protegido ─────────────────────────
  {
    path: '',
    loadComponent: () => import('./core/layout/layout.component').then(c => c.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES),
      },
      {
        path: 'matriculas',
        loadChildren: () => import('./features/matriculas/matriculas.routes').then(m => m.MATRICULAS_ROUTES),
      },
      {
        path: 'materias',
        loadChildren: () => import('./features/materias/materias.routes').then(m => m.MATERIAS_ROUTES),
      },
      {
        path: 'estudiantes',
        loadChildren: () => import('./features/estudiantes/estudiantes.routes').then(m => m.ESTUDIANTES_ROUTES),
      },
      {
        path: 'profesores',
        loadChildren: () => import('./features/profesores/profesores.routes').then(m => m.PROFESORES_ROUTES),
      },
      {
        path: 'carreras',
        loadChildren: () => import('./features/carreras/carreras.routes').then(m => m.CARRERAS_ROUTES),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  // ── Fallback ─────────────────────────────────────────────────────
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];

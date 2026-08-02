import { Routes } from '@angular/router';

export const CARRERAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/carreras-list/carreras-list.component').then(m => m.CarrerasListComponent)
  }
];

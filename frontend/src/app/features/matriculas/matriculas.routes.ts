import { Routes } from '@angular/router';

export const MATRICULAS_ROUTES: Routes = [
  {
    path: 'registro',
    loadComponent: () => import('./components/registro-matricula/registro-matricula.component').then(c => c.RegistroMatriculaComponent)
  },
  {
    path: '',
    redirectTo: 'registro',
    pathMatch: 'full'
  }
];

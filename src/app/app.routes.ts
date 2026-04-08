import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },

  {
    path: '',
    loadComponent: () => import('./mainlayout').then(m => m.Mainlayout),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/Dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'employee',
        loadComponent: () => import('./pages/Employee/employee').then(m => m.Employee)
      }
    ]
  }
];

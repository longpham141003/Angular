import { Routes } from '@angular/router';
import { Login } from './views/auth/login/login';
import { MainLayout } from './views/main/layouts/main-layout/main-layout';
import { nonAuthGuard } from './shared/guards/non-auth.guard';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login, canActivate: [nonAuthGuard] },

  {
    path: 'main',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./views/main/pages/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'employees',
        loadComponent: () => import('./views/main/pages/employee-list/employee-list').then(m => m.EmployeeList)
      },
      {
        path: 'departments',
        loadComponent: () => import('./views/main/pages/department-list/department-list').then(m => m.DepartmentList)
      }
    ]
  },

  { path: '**', redirectTo: '/login' }
];

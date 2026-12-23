import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    loadComponent: () => import('./views/home/home-view.component').then((module) => module.HomeViewComponent),
  },
  {
    path: 'users-v2',
    loadComponent: () => import('./views/users-v2/users-view-v2.component').then((module) => module.UsersViewV2Component),
  },
  {
    path: 'users',
    loadComponent: () => import('./views/users/users-view.component').then((module) => module.UsersViewComponent),
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];

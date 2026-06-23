import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
  { path: 'api-externa', loadComponent: () => import('./paginas/api-externa/api-externa.page').then(m => m.ApiExternaPage) },
  { path: 'firebase-crud', loadComponent: () => import('./paginas/firebase-crud/firebase-crud.page').then(m => m.FirebaseCrudPage) },
];
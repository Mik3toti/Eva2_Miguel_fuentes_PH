import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },

  {
    path: 'configuracion',
    loadComponent: () => import('./Paginas/configuracion/configuracion.component').then(m => m.ConfiguracionComponent),

  },
  {
    path: 'gestion-de-citas',
    loadComponent: () => import('./Paginas/gestion-de-citas/gestion-de-citas.component').then(m=>m.GestionDeCitasComponent),

  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];

import { CanMatchFn, Routes } from '@angular/router';

// Solo deja pasar /es y /ca
const idiomaValido: CanMatchFn = (_route, segmentos) =>
  ['es', 'ca'].includes(segmentos[0]?.path);

export const routes: Routes = [
  { path: '', redirectTo: 'es', pathMatch: 'full' },
  {
    path: ':lang',
    canMatch: [idiomaValido],
    loadComponent: () => import('./core/layout/shell/shell').then(m => m.Shell),
    children: [
      { path: '', loadComponent: () => import('./pages/inicio/inicio').then(m => m.Inicio) },
      { path: 'clases', loadComponent: () => import('./pages/clases/clases').then(m => m.Clases) },
      { path: 'horarios', loadComponent: () => import('./pages/horarios/horarios').then(m => m.Horarios) },
      { path: 'galeria', loadComponent: () => import('./pages/galeria/galeria').then(m => m.Galeria) },
      { path: 'noticias', loadComponent: () => import('./pages/noticias/noticias').then(m => m.Noticias) },
    ],
  },
  { path: '**', redirectTo: 'es' },
];
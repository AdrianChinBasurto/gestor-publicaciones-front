import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module')
      .then(m => m.AuthModule)
  },
  {
    path: 'publicaciones',
    loadChildren: () => import('./features/publicaciones/publicaciones.module')
      .then(m => m.PublicacionesModule)
  },
  {
    path: 'catalogo',
    loadChildren: () => import('./features/catalogo/catalogo.module')
      .then(m => m.CatalogoModule)
  },
  {
    path: 'notificaciones',
    loadChildren: () => import('./features/notificaciones/notificaciones.module')
      .then(m => m.NotificacionesModule)
  },
  { path: '', pathMatch: 'full', redirectTo: 'catalogo' },
  { path: '**', redirectTo: 'catalogo' }
];

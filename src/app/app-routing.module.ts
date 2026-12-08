import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'pages',
    loadChildren: () =>
      import('./pages/pages-module').then((m) => m.PagesModule),
  },
  {
    path: '',
    loadChildren: () =>
      import('./auth/auth-module').then((m) => m.AuthModule),
     data: { hideLayout: true }
  },
  {
    path: 'shared',
    loadChildren: () =>
      import('./shared/shared-module').then((m) => m.SharedModule),
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule { }

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  // Public routes
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  // { path: 'login', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  // { path: 'home', loadChildren: () => import('./home/home.module').then(m => m.HomeModule) },

  // Admin routes — lazy loaded
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
  },

  // Wildcard
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
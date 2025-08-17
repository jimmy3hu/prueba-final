import { Routes } from '@angular/router';

import { HomeComponent } from './modules/outer/pages/home/home.component';
import { GalleryComponent } from './modules/outer/pages/gallery/gallery.component';
import { ProductDetailsComponent } from './modules/outer/components/product-details/product-details.component';
import { NotFoundComponent } from './shared/components/not-found/not-found.component';
import { TablesComponent } from './modules/outer/pages/tables/tables.component';
import { LoginComponent } from './modules/outer/pages/login/login.component';
import { FetchingComponent } from './modules/outer/pages/fetching/fetching.component';
import { PerfilComponent } from './modules/outer/pages/perfil/perfil.component';
import { CartComponent } from './modules/outer/pages/cart/cart.component';


import { authGuard } from './auth.guard';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'gallery/:category/:id', component: ProductDetailsComponent },
  { path: 'producto/:id', component: ProductDetailsComponent },

  {
    path: 'carrito',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./modules/outer/pages/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'nosotros',
    loadComponent: () =>
      import('./modules/outer/pages/nosotros/nosotros.component').then(m => m.NosotrosComponent)
  },

  { path: 'tables', component: TablesComponent, canActivate: [authGuard] },
  { path: 'fetching', component: FetchingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'cart', component: CartComponent },

  {
    path: 'registro',
    loadComponent: () =>
      import('./registro/registro.component').then(m => m.RegistroComponent)
  },

  {
    path: 'perfil',
    component: PerfilComponent,
    canActivate: [authGuard]
  },

  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () =>
      import('./admin/admin.component').then(m => m.AdminComponent)
  },

  { path: '**', component: NotFoundComponent }
];


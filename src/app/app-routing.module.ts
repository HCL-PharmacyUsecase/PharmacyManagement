import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { HomeComponent } from './features/shop/home/home.component';
import { CartComponent } from './features/cart/cart/cart.component';
import { CheckoutComponent } from './features/cart/checkout/checkout.component';
import { authGuard } from './core/auth/auth.guard';
import { OrderHistoryComponent } from './features/profile/order-history/order-history.component';

const routes: Routes = [
  {path:'login' , component : LoginComponent},
  {path:'register' , component : RegisterComponent},
  {path:'home' , component : HomeComponent},
  {path:'cart' , component : CartComponent},
  {path:'checkout' , component : CheckoutComponent , canActivate : [authGuard]},
  {path:'profile/orders' , component : OrderHistoryComponent , canActivate : [authGuard]},
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './core/auth/login/login.component';
import { RegisterComponent } from './core/auth/register/register.component';
import { HomeComponent } from './features/shop/home/home.component';
import { MedicineDetailsComponent } from './features/shop/medicine-details/medicine-details.component';
import { SearchComponent } from './features/shop/search/search.component';
import { CartComponent } from './features/cart/cart/cart.component';
import { CheckoutComponent } from './features/cart/checkout/checkout.component';
import { OrderHistoryComponent } from './features/profile/order-history/order-history.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { MedicineCardComponent } from './shared/components/medicine-card/medicine-card.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthInterceptor } from './core/auth/auth.interceptor';

@NgModule({
  declarations: [
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent,
    HttpClientModule,

    
    LoginComponent,
    RegisterComponent,
    HomeComponent,
    MedicineDetailsComponent,
    SearchComponent,
    CartComponent,
    CheckoutComponent,
    OrderHistoryComponent,
    NavbarComponent,
    FooterComponent,
    MedicineCardComponent,
    ToastComponent
  ],
  providers: [ {
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
  }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

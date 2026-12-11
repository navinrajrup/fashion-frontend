import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './homepage/homepage.component';
import { ProductListPage } from './list-product/list-product';
import { ProductDetailsComponent } from './product-details/product-details';
import { AppRegistrationLoginComponent } from '../auth/app-registration-login/app-registration-login';
import { CartProductsPage } from './cart-products/cart-products';
import { CheckoutPage } from './checkout/checkoutComponent';
import { SplashComponent } from './splash/splashComponent';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },
  { path: 'home', component: HomePage },
  { path: 'list-product', component: ProductListPage },
  { path: 'product-details', component: ProductDetailsComponent },
  { path: 'create-account-login', component: AppRegistrationLoginComponent },
  { path: 'cart', component: CartProductsPage },
  { path: 'checkout', component: CheckoutPage },
  {
    path: 'splash',
    component: SplashComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule { }

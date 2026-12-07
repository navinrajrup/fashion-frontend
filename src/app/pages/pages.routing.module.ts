import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePage } from './homepage/homepage.component';
import { ProductListPage } from './list-product/list-product';
import { ProductDetailsComponent } from './product-details/product-details';
import { CartPageProductsComponent } from './cart-products/cart-products';
import { AppRegistrationLoginComponent } from '../auth/app-registration-login/app-registration-login';

const routes: Routes = [
  { path: 'home', component: HomePage },
  { path: 'list-product', component: ProductListPage },
  { path: 'product-details', component: ProductDetailsComponent },
  { path: 'create-account-login', component: AppRegistrationLoginComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [],
})
export class PagesRoutingModule { }

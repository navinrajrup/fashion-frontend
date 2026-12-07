import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages.routing.module';
import { IonToolbar } from '@ionic/angular';
import {
  IonButton,
  IonInput,
  IonContent,
  IonItem,
  IonLabel,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonHeader,
  IonTitle,
  IonButtons,
  IonFooter,
  IonSpinner,
  IonBadge,
  IonItemDivider,
  IonBackButton,
  IonChip
} from '@ionic/angular';
import { HomePage } from './homepage/homepage.component';
import { ProductListPage } from './list-product/list-product';
import { ProductDetailsComponent } from './product-details/product-details';
import { CartPageProductsComponent } from './cart-products/cart-products';
import { AppRegistrationLoginComponent } from '../auth/app-registration-login/app-registration-login';
import { ReactiveFormsModule } from '@angular/forms';
// import { ScrollingModule } from '@angular/cdk/scrolling';
@NgModule({
  declarations: [HomePage, ProductDetailsComponent, CartPageProductsComponent, AppRegistrationLoginComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PagesRoutingModule,
    ProductListPage,
    IonButton,
    IonInput,
    IonContent,
    IonItem,
    IonLabel,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    IonToolbar,
    IonHeader,
    IonTitle,
    IonButtons,
    IonFooter,
    IonSpinner,
    IonBadge,
    IonItemDivider,
    IonBackButton,
    IonChip

  ]
})
export class PagesModule { }

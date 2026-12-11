import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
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
import { ReactiveFormsModule } from '@angular/forms';
import { CartProductsPage } from './cart-products/cart-products';

// import { ScrollingModule } from '@angular/cdk/scrolling';
import { FormsModule } from '@angular/forms';
import { CheckoutPage } from './checkout/checkoutComponent';
import { SplashComponent } from './splash/splashComponent';

@NgModule({
  declarations: [HomePage, ProductDetailsComponent, ProductListPage, CartProductsPage, CheckoutPage, CheckoutPage, SplashComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PagesRoutingModule,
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
    IonChip,
    FormsModule


  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class PagesModule { }

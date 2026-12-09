import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import {
  IonicRouteStrategy,
  provideIonicAngular,
  IonApp,
  IonRouterOutlet,
} from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { provideHttpClient } from '@angular/common/http';
import { PaymentComponent } from './shared/payment/paymentComponent';


@NgModule({
  declarations: [AppComponent, PaymentComponent],

  imports: [
    BrowserModule,
    AppRoutingModule,

    IonApp,
    IonRouterOutlet,
  ],

  providers: [
    provideIonicAngular(),
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy,
    },
    provideHttpClient(),
  ],

  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { }

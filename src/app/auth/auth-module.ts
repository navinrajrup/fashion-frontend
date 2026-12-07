import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonButton,
  IonInput,
  IonContent,
  IonItem,
  IonLabel,
  IonIcon,
  IonSegment,
  IonSegmentButton,
  IonSpinner
} from '@ionic/angular';

import { AuthRoutingModule } from './auth-routing-module';
import { LoginPage } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ReactiveFormsModule } from '@angular/forms';
import { OtpVerifyModalComponent } from './otp/verify-otp.component';
import { AppRegistrationLoginComponent } from './app-registration-login/app-registration-login';


@NgModule({
  declarations: [LoginPage, RegisterComponent, OtpVerifyModalComponent, AppRegistrationLoginComponent],
  imports: [
    CommonModule,
    FormsModule,
    AuthRoutingModule,
    IonButton,
    IonInput,
    IonContent,
    IonItem,
    IonLabel,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    ReactiveFormsModule,
    IonSpinner
  ],
  exports: [LoginPage, RegisterComponent],
})
export class AuthModule { }

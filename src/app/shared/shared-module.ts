import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedRoutingModule } from './shared-routing-module';
import { HeaderComponent } from './header/headerComponent';
import { FooterComponent } from './footer/footerComponent';
import { SideComponent } from './sidebar/sideComponent';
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
  IonChip,
  IonToolbar,

} from '@ionic/angular';



@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    SideComponent
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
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
    IonChip,
    IonToolbar

  ],
  exports: [
    HeaderComponent,
    FooterComponent,
    SideComponent
  ]
})
export class SharedModule { }

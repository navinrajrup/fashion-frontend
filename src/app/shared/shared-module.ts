import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedRoutingModule } from './shared-routing-module';
import { HeaderComponent } from './header/headerComponent';
import { FooterComponent } from './footer/footerComponent';
import { SideComponent } from './sidebar/sideComponent';



@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    SideComponent
  ],
  imports: [
    CommonModule,
    SharedRoutingModule
  ]
})
export class SharedModule { }

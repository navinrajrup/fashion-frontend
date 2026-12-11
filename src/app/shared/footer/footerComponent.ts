import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-component',
  standalone: false,
  templateUrl: './footerComponent.html',
  styleUrl: './footerComponent.scss'
})
export class FooterComponent {

  activeTab = 'home';

  cartCount = 1;

  selectTab(tab: string) {
    this.activeTab = tab;

    console.log('Selected Tab:', tab);
  }

 }

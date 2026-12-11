import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { cartOutline, home, playCircleOutline, appsOutline, personOutline } from 'ionicons/icons';
@Component({
  selector: 'app-header-component',
  standalone: false,
  templateUrl: './headerComponent.html',
  styleUrl: './headerComponent.scss'
})
export class HeaderComponent {

  cartCount: number = 2;
constructor() {
  addIcons({ cartOutline, home, playCircleOutline, appsOutline, personOutline });
}


  cartIcon = cartOutline;
  homeIcon = home;
  playIcon = playCircleOutline;
  categoryIcon = appsOutline;
  accountIcon = personOutline;
 }

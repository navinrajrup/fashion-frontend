import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  bagHandleOutline,
  phonePortraitOutline,
  mailOutline,
  arrowForwardOutline,
  logoGoogle,
  homeOutline,
  storefrontOutline,
  pricetagOutline,
  refreshOutline,
  shirtOutline,
  shieldCheckmarkOutline
} from 'ionicons/icons';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    addIcons({
      'bag-handle-outline': bagHandleOutline,
      'phone-portrait-outline': phonePortraitOutline,
      'mail-outline': mailOutline,
      'arrow-forward-outline': arrowForwardOutline,
      'logo-google': logoGoogle,
      'home-outline': homeOutline,
      'storefront-outline': storefrontOutline,
      'pricetag-outline': pricetagOutline,
      'refresh-outline': refreshOutline,
      'shirt-outline': shirtOutline,
      'shield-checkmark-outline': shieldCheckmarkOutline,
    });
  }
}


import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { addIcons } from 'ionicons';
import { Router, NavigationEnd } from '@angular/router';

import { filter, startWith } from 'rxjs/operators';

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

  private router = inject(Router);

  // Listen to route changes
  private navigation = toSignal(
    this.router.events.pipe(
      filter(
        (event): event is NavigationEnd =>
          event instanceof NavigationEnd
      ),
      startWith(null)
    ),
    { initialValue: null }
  );

  // Hide Header and Footer on Auth pages
  showLayout = computed(() => {

    this.navigation();

    const currentRoute = this.router.url
      .split('?')[0]
      .split('#')[0];

    const hideRoutes = [
      '/login',
      '/register',
      '/forgot-password',
      '/verify-otp',
      '/app-login',
      '/pages/checkout'
    ];

    return !hideRoutes.some(
      route =>
        currentRoute === route ||
        currentRoute.startsWith(route + '/')
    );
  });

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

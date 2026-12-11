import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { registerIonicons } from './app/shared/icons/ionicons';
import { register } from 'swiper/element/bundle';

registerIonicons();
register();

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));

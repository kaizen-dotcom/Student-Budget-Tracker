import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
//import para sa icons
import { addIcons } from 'ionicons';
import { arrowBackOutline,homeOutline,
  addCircleOutline,
  walletOutline,
  settingsOutline,
  bagHandle,
  cafe,
  car,
  home,
  phonePortrait,
  mailOutline,
  heart,
  personOutline,
  notificationsOutline,
  informationCircleOutline,
  logOutOutline,
  chevronForwardOutline,
  ellipsisHorizontal, alertCircle, 
  flag, 
  bulb, 
  statsChart,
cameraOutline,
alertCircleOutline,
  trophyOutline,
  sparklesOutline,
  documentTextOutline,
  arrowBack} from 'ionicons/icons';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
//icons 
addIcons({
  'arrow-back-outline': arrowBackOutline,
  'home-outline': homeOutline,
  'add-circle-outline': addCircleOutline,
  'wallet-outline': walletOutline,
  'settings-outline': settingsOutline,
  'bag-handle': bagHandle,
  'cafe': cafe,
  'car': car,
  'home': home,
  'phone-portrait': phonePortrait,
  'heart': heart,
  'ellipsis-horizontal': ellipsisHorizontal,
  'person-outline': personOutline,
  'notifications-outline': notificationsOutline,
  'information-circle-outline': informationCircleOutline,
  'log-out-outline': logOutOutline,
  'chevron-forward-outline': chevronForwardOutline,
  'alert-circle': alertCircle,
  'flag': flag,
  'bulb': bulb,
  'stats-chart': statsChart,
  'camera-outline':cameraOutline,
  'alert-circle-outline': alertCircleOutline,
  'trophy-outline': trophyOutline,
  'sparkles-outline': sparklesOutline,
  'document-text-outline': documentTextOutline,
  'arrow-back': arrowBack,
  'mail-outline': mailOutline
});

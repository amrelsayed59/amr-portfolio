import { bootstrapApplication, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [provideClientHydration(withEventReplay())],
}).catch(console.error);

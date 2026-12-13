import { bootstrapApplication, BootstrapContext, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { App } from './app/app';

export default (context: BootstrapContext) => bootstrapApplication(App, {
  providers: [
    provideClientHydration(withEventReplay()),
    provideServerRendering(withRoutes([{ path: '', renderMode: RenderMode.Prerender }])),
  ],
}, context);

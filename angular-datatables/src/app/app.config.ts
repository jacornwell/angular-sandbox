import { ApplicationConfig, inject, Injector, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { registerTableRowActionElement } from './components/table-row-action/table-row-action.element';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAppInitializer(() => {
      const injector = inject(Injector);
      registerTableRowActionElement(injector);
    }),
    provideRouter(routes)
  ]
};

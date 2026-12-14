import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideOptimus } from '@openng/optimus-ui/config';
import { FudoshinPreset } from '../theme/fudoshin-preset';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })
    ),
    provideOptimus({
      theme: {
        preset: FudoshinPreset,
        options: {
          darkModeSelector: false,
          cssLayer: { name: 'optimus', order: 'theme, base, optimus' }
        }
      }
    }),
  ],
};
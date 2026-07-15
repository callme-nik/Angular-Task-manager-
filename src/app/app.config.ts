import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { QUILL_CONFIG_TOKEN } from 'ngx-quill';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: QUILL_CONFIG_TOKEN,
      useValue: {
        modules: {
          toolbar: [['bold', 'italic', 'underline'], [{ list: 'bullet' }]],
        },
      },
    },
  ]
};

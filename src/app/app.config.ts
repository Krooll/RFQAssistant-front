import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideTranslateService, TranslateLoader, TranslateService } from '@ngx-translate/core';
import { HttpLoaderFactory } from '@core/pipes/translate-pipe/translate-loader';
import { HttpClient, provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { Translate } from '@core/services/translate-service/translate';
import { AuthInterceptor } from '@core/interceptors/authInterceptor';
import { ErrorInterceptor } from '@core/interceptors/errorInterceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withXhr(), withInterceptors([AuthInterceptor, ErrorInterceptor])),
    provideTranslateService({
      fallbackLang: 'pl',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      const languageService = inject(Translate);

      const lang = localStorage.getItem('currentLang') ?? 'pl';
      languageService.currentLanguage.set(lang);
      translate.addLangs(['pl', 'en']);
      translate.use(lang);

      return;
    }),
  ],
};

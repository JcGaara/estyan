import { DecimalPipe, registerLocaleData } from '@angular/common';
import { HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import localeBO from '@angular/common/locales/es-BO';
import localeCO from '@angular/common/locales/es-CO';
import localeEC from '@angular/common/locales/es-EC';
import localeGT from '@angular/common/locales/es-GT';
import localeMX from '@angular/common/locales/es-MX';
import localePE from '@angular/common/locales/es-PE';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, inject, provideAppInitializer } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbActiveModal, NgbDropdownModule, NgbModalModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpLoadingInterceptor } from './shared/interceptors/http-loading.interceptor';
import { HttpRequestInterceptor } from './shared/interceptors/http-request.interceptor';
import { HttpResponseInterceptor } from './shared/interceptors/http-response.interceptor';
import { MsalConfigDynamicModule } from './msal-config-dynamic.module';
import { SpinnerOverlayComponent } from './shared/components/spinner-overlay/spinner-overlay.component';

/*
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { environments } from 'src/environments/environment';

const appInsights = new ApplicationInsights({
  config: {
    instrumentationKey:environments.applicationInsightsKey,
    enableAutoRouteTracking: true,
  }
});
appInsights.loadAppInsights();*/

import { HttpResponse401Interceptor } from './shared/interceptors/http-response-401.interceptor';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import dayjs from 'dayjs';
import 'dayjs/locale/es';

import { AppConfig } from './app.config';
import { BrowserService } from './shared/services/browser.service';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ToastUiComponent } from './shared/standalone/toastui/toastui.component';

registerLocaleData(localeEC);
registerLocaleData(localeCO);
registerLocaleData(localePE);
registerLocaleData(localeBO);
registerLocaleData(localeMX);
registerLocaleData(localeGT);

export function initConfig(config: AppConfig) {
  console.log('initConfig');
  return () => config.load().then(() => {
    console.log('Configuración cargada correctamente.');
  });
}

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http,
    './assets/i18n/',
    '.json?cb=' + new Date().getTime());
}

export function initBrowserClass(browserService: BrowserService) {
  return () => browserService.applyBrowserClass();
}

@NgModule({ declarations: [
        AppComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    bootstrap: [AppComponent], imports: [BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        NgbModalModule,
        CarouselModule,
        ToastUiComponent,
        TranslateModule.forRoot({
            defaultLanguage: 'ec',
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient],
            },
    }),
    MsalConfigDynamicModule.forRoot(''),
    SpinnerOverlayComponent
  ],
  // schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
        // { provide: 'APP_INSIGHTS', useValue: appInsights },
        AppConfig,
        provideAppInitializer(() => {
        const initializerFn = (initConfig)(inject(AppConfig));
        return initializerFn();
      }),
        {
            provide: HTTP_INTERCEPTORS, useClass: HttpResponseInterceptor, multi: true
        },
        {
            provide: HTTP_INTERCEPTORS, useClass: HttpRequestInterceptor, multi: true
        },
        {
            provide: HTTP_INTERCEPTORS, useClass: HttpLoadingInterceptor, multi: true
        },
        {
            provide: HTTP_INTERCEPTORS, useClass: HttpResponse401Interceptor, multi: true
        },
        [DecimalPipe],
        NgbActiveModal,
        NgbDropdownModule,
        NgbNavModule,
        provideAppInitializer(() => {
        const initializerFn = (initBrowserClass)(inject(BrowserService));
        return initializerFn();
      }),
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule {
  constructor(private translate: TranslateService) {
    // Establece el idioma inicial de dayjs al idioma actual de la app
    const currentLang = this.translate.currentLang || this.translate.defaultLang;
    dayjs.locale(currentLang.split('-')[0]); // Usa 'es' de 'es-EC'

    // Escucha los cambios de idioma para actualizar dayjs dinámicamente
    this.translate.onLangChange.subscribe(event => {
      dayjs.locale(event.lang.split('-')[0]);
    });
  }
}

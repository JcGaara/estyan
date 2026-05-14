import { InjectionToken, NgModule, inject, provideAppInitializer } from '@angular/core';
import {
  IPublicClientApplication, PublicClientApplication,
  LogLevel,
  BrowserCacheLocation,
  Configuration,
  InteractionType
} from '@azure/msal-browser';
import {
  MsalGuard, MsalBroadcastService,
  MsalInterceptorConfiguration, MsalModule, MSAL_INSTANCE,
  MsalGuardConfiguration, MSAL_GUARD_CONFIG, MSAL_INTERCEPTOR_CONFIG, MsalService
} from '@azure/msal-angular';
import {AppConfig} from './app.config';
import { LocalStorageService } from "./shared/services/local-storage.service";

const AUTH_CONFIG_URL_TOKEN = new InjectionToken<string>('AUTH_CONFIG_URL');

export function initializerFactory(config: AppConfig): any {
  return async () => {
    try {
      await config.load();
      let instance = (config as any).getMsalInstance?.();
      if (!instance) {
        instance = MSALInstanceFactory(config);
        await instance.initialize();
        config.setMsalInstance(instance);
        console.log('MSAL inicializado via APP_INITIALIZER');
      } else {
        console.log('MSAL ya estaba inicializado');
      }
    } catch (error) {
      console.error('Error inicializando MSAL:', error);
      throw error;
    }
  };
}

export function loggerCallback(logLevel: LogLevel, message: string) {
  console.log(message);
}

export function MSALInstanceFactory(config: AppConfig): IPublicClientApplication {
  const existing = (config as any).getMsalInstance?.();
  if (existing) return existing as IPublicClientApplication;
  const appCfg: any = config.getConfig?.() ?? undefined;
  const msalConfigAuth = appCfg?.msalAzureB2C?.auth;

  if (!msalConfigAuth) {
    console.error('MSAL configuration not found in AppConfig.');
    LocalStorageService.RemoveAll();
    throw new Error('Missing MSAL auth configuration.');
  }

  const authority: string = msalConfigAuth.authority;
  let knownAuthorities: string[] | undefined;
  try {
    const url = new URL(authority);
    knownAuthorities = [url.host];
  } catch (e) {
    console.warn('Invalid authority URL in configuration:', authority);
  }

  const msalConfig: Configuration = {
    auth: {
      authority,
      clientId: msalConfigAuth.clientId || msalConfigAuth.client_id,
      redirectUri: window.location.origin,
      knownAuthorities,
    },
    cache: {
      cacheLocation: BrowserCacheLocation.LocalStorage,
    },
    system: {
      allowRedirectInIframe: true,
      loggerOptions: {
        loggerCallback,
        logLevel: LogLevel.Info,
        piiLoggingEnabled: false
      }
    }
  };
  return new PublicClientApplication(msalConfig);
}

export function MSALInterceptorConfigFactory(config: AppConfig): MsalInterceptorConfiguration {
  const msalCfg: any = (config.getConfig?.() || {}).msal || {};
  const interceptorCfg: any = msalCfg.interceptor || {};
  const protectedMapCfg = interceptorCfg.protectedResourceMap || [];
  const protectedResourceMap = new Map<string, Array<string>>(protectedMapCfg);

  return {
    interactionType: interceptorCfg.interactionType || InteractionType.Redirect,
    protectedResourceMap
  };
}

export function MSALGuardConfigFactory(config: AppConfig): MsalGuardConfiguration {
  const msalCfg: any = (config.getConfig?.() || {}).msal || {};
  const guardCfg: any = msalCfg.guard || {};
  return {
    interactionType: guardCfg.interactionType || InteractionType.Redirect,
    authRequest: guardCfg.authRequest || { scopes: ['openid', 'profile'] }
  };
}

@NgModule({
  providers: [],
  imports: [MsalModule]
})
export class MsalConfigDynamicModule {

  static forRoot(configFile: string) {
    return {
      ngModule: MsalConfigDynamicModule,
      providers: [
        AppConfig,
        {provide: AUTH_CONFIG_URL_TOKEN, useValue: configFile},
        provideAppInitializer(() => {
        const initializerFn = (initializerFactory)(inject(AppConfig));
        return initializerFn();
      }),
        {
          provide: MSAL_INSTANCE,
          useFactory: MSALInstanceFactory,
          deps: [AppConfig]
        },
        {
          provide: MSAL_GUARD_CONFIG,
          useFactory: MSALGuardConfigFactory,
          deps: [AppConfig]
        },
        {
          provide: MSAL_INTERCEPTOR_CONFIG,
          useFactory: MSALInterceptorConfigFactory,
          deps: [AppConfig]
        },
        MsalService,
        MsalGuard,
        MsalBroadcastService
      ]
    };
  }
}

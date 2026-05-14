import { Component, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from './modules/auth/auth.service';
import { DataLayerService } from './shared/services/data-layer.service';

import { CookieLogoutPollingService } from './modules/auth/cookie-logout-polling.service';
import { ApplicationInsightsService } from './shared/services/application-insights.service';
import { AuthServiceAzureAd } from './shared/services/auth-service-azure-ad';
import { CountryCodeSharedServices } from './shared/services/country-code-shared.services';
import { StorageKeys } from './shared/utils/Constantes';
import { filter, Subscription, tap, takeUntil, interval } from 'rxjs';
import { Subject } from 'rxjs';
import { LocalStorageService } from './shared/services/local-storage.service';
import { AuthServiceAzureB2c } from './shared/services/auth-service-azure-b2c';
import { GrupoPersonalService } from './modules/grupo-personal/services/grupo-personal.service';
import { SignalNotificationService } from "./modules/auth/signal-notification.service";
import { FunctionsGeneric } from "./shared/utils/functions.generics";
import { AppConfig } from './app.config';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'ggp-web';
  isIframe = false;
  loginDisplay = false;
  private startTime!: number;
  protected subscription = new Subscription();
  protected signalRService = inject(SignalNotificationService);
  public appConfig = inject(AppConfig);
  private countrySubscription: Subscription | undefined;
  private destroy$ = new Subject<void>();
  private storageEventListener?: (event: StorageEvent) => void;
  private logoutChannel?: BroadcastChannel;

  private lastActivityAt = Date.now();
  private readonly ACTIVE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes considered as "active"
  private readonly activityEvents: Array<keyof WindowEventMap> = [
    'mousemove',
    'mousedown',
    'keydown',
    'scroll',
    'click',
    'touchstart',
    'touchmove'
  ];

  constructor(
    private router: Router,
    private _dataLayerService: DataLayerService,
    public translate: TranslateService,
    public authService: AuthService,
    private cookieLogoutPollingService: CookieLogoutPollingService,
    private authServiceAzureAD: AuthServiceAzureAd,
    private authServiceAzureB2c: AuthServiceAzureB2c,
    private countryCodeSharedServices: CountryCodeSharedServices,
    public applicationInsightsService: ApplicationInsightsService,
    private zone: NgZone,
    public personalGroupService: GrupoPersonalService
  ) {

    const countryCode = this.authService.getCountryCode() ? this.authService.getCountryCode() : 'ec';
    console.log('todo1:>' + countryCode)

    this.initSignalRConnectionByAccountActive();

    const { idToken } = this.authServiceAzureAD.handleCallback();
    if (idToken) {
      localStorage.setItem(StorageKeys.ADTOKEN, idToken)
      this.router.navigate(['login-staff'])
    }

    this.authServiceAzureB2c.handleCallbackChangePassword();

  }


  async ngOnInit(): Promise<void> {

    await this.authServiceAzureB2c.initHandleRedirect();
    this.registerActivityListeners();
    this.initTimeoutDaemonSignalR();

    this.isIframe = window !== window.parent && !window.opener;

    this.countrySubscription = this.countryCodeSharedServices.sharedVariable$
      .pipe(
        filter((countryCodeValue) => countryCodeValue !== null && countryCodeValue !== undefined && countryCodeValue !== ''),
        tap(countryCode => console.log('Valor compartido en el servicio:', countryCode))
      )
      .subscribe({
        next: (countryCode) => {
          const lang = countryCode.toLowerCase();
          console.log(`Intentando usar idioma: ${lang}`);
          this.translate.use(lang).subscribe({
            next: () => {
              console.log(`Traducciones cambiadas y cargadas para: ${lang}`);
            },
            error: (error) => {
              console.error(`Error cargando traducciones para ${lang}:`, error);
              const defaultLang = this.translate.getDefaultLang() || 'ec';
              console.log('Volviendo al idioma por defecto:', defaultLang);
              this.translate.use(defaultLang);
            }
          });
          // this.translate.setDefaultLang(lang); // Establecer el idioma por defecto
        },
        error: (err) => {
          console.error('Error en la suscripción a sharedVariable$:', err);
          // Manejar errores de la suscripción si es necesario
        }
      })

    let countryCodeLocalStorage = LocalStorageService.GetLocalStorage(StorageKeys.COUNTRY_CODE);
    if (countryCodeLocalStorage) {
      this.countryCodeSharedServices.updateSharedVariable(countryCodeLocalStorage);
    }

    // Consolidar todas las suscripciones a router.events en una sola
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.startTime = performance.now();
        }
        if (event instanceof NavigationEnd) {
          // Log page view para DataLayer
          this._dataLayerService.logPageView(event.url);

          // Medir tiempo de carga
          const loadTime = performance.now() - this.startTime;
          console.log(`Tiempo de carga de la ruta: ${loadTime} ms, URL: ${encodeURI(event.url)}`);
          this.applicationInsightsService.logTrackTrace({ message: `Tiempo Carga Navegate ${loadTime} ms, URL: ${event.url}` });

          // Log del hash actual (solo para debugging)
          console.log('El hash actual es:', this.router.url);
        }
      });

    // Inicializar canal de broadcast para manejar logout entre pestañas
    this.logoutChannel = new BroadcastChannel('app-logout');
    this.logoutChannel.onmessage = (ev: MessageEvent) => {
      if (ev?.data?.type === 'logout') {
        const loginType = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
        if (loginType === StorageKeys.LOGIN_TYPE_B2C) {
          this.authServiceAzureB2c.logout(window.location.origin + "#/id");
        } else {
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        }
      }
    };

    // Guardar referencia al event listener para poder removerlo después
    this.storageEventListener = (event: StorageEvent) => {
      console.log("storageEventListener call");
      if (event.key === 'session-expired') {
        this.zone.run(() => {
          this.personalGroupService.setTimeOutSession(true);
        });
      }
    };
    window.addEventListener('storage', this.storageEventListener);

    const loginType = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
    if (loginType === StorageKeys.LOGIN_TYPE_B2C) {
      // Si el localStorage ya refleja logout, emitir mensaje por BroadcastChannel
      try {
        const isLoggedOutLS = LocalStorageService.GetLocalStorage(StorageKeys.LOGOUT_STATUS);
        if (isLoggedOutLS === 'true') {
          this.logoutChannel?.postMessage({ type: 'logout' });
        }
      } catch (e) {
        console.error('Error emitiendo BroadcastChannel logout desde localStorage', e);
      }
    }

    // Iniciar el sondeo de la cookie de sesión
    this.cookieLogoutPollingService.startCookiePolling();

    window.onload = () => {
      const currentUrl = window.location.href;
      console.log('La página ha cargado completamente ', window.performance.now(), 'URL:', currentUrl);
      const sessionId = this.applicationInsightsService.getSessionId();
      console.log('Session ID', sessionId);

      this.applicationInsightsService.logTrackTrace({ message: `Tiempo Carga Onload ${window.performance.now()} ms, URL: ${currentUrl}` });
    };
  }

  ngOnDestroy() {
    // Parar el sondeo cuando el componente se destruya
    this.cookieLogoutPollingService.stopCookiePolling();
    // Limpiar todas las suscripciones usando takeUntil
    this.destroy$.next();
    this.destroy$.complete();

    // Limpiar suscripción de country si existe
    this.removeActivityListeners();
    this.subscription?.unsubscribe();
    if (this.countrySubscription) {
      this.countrySubscription.unsubscribe();
    }

    // Remover event listener de storage
    if (this.storageEventListener) {
      window.removeEventListener('storage', this.storageEventListener);
    }
    // Cerrar BroadcastChannel
    try { this.logoutChannel?.close(); } catch { }
  }

  private initSignalRConnectionByAccountActive(): void {
    const token = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
    if (token) {
      const decodedToken = FunctionsGeneric.getDecodedToken(token);

      this.signalRService.startConnection(decodedToken.sub, () => {
        const userCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE);
        const sessionId = this.applicationInsightsService.getSessionId();
        this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_AppComponent_initSignalRConnectionByAccountActive_${userCode}_${sessionId}` });

        this.router.navigate(['/auth/logout']);
      });
    }
  }

  private activityHandler = () => {
    // Only mark activity if page is visible or the event is not visibilitychange
    if (document.visibilityState === 'visible' || (document as any).visibilityState === undefined)
      this.lastActivityAt = Date.now();
  };

  private registerActivityListeners(): void {
    this.activityEvents.forEach(evt => window.addEventListener(evt, this.activityHandler, { passive: true } as any));
  }

  private removeActivityListeners(): void {
    this.activityEvents.forEach(evt => window.removeEventListener(evt, this.activityHandler as EventListener));
  }

  private initTimeoutDaemonSignalR(): void {
    const cfg = this.appConfig?.getConfig?.() || {};
    this.subscription.add(
      interval(Number(cfg?.minutesInactiveMs) * 60 * 1000).subscribe(() => this.checkTokenValidity())
    );
  }

  private isUserActive(): boolean {
    return Date.now() - this.lastActivityAt < this.ACTIVE_WINDOW_MS;
  }

  private async checkTokenValidity(): Promise<void> {
    try {
      const msalToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
      const decoded: { exp: number } = FunctionsGeneric.getDecodedToken(msalToken);
      const expiresAtStr = decoded?.exp as number;

      if (!msalToken || !expiresAtStr) return;
      const expiresAt = Number(expiresAtStr);
      if (Number.isFinite(expiresAt)) {
        const now = Math.floor(Date.now() / 1000);
        if (now >= expiresAt) {
          if (this.isUserActive()) {
            this.authServiceAzureB2c.acquireAndPersistMsalToken();
            return;
          }
          this.authServiceAzureB2c.checkActivityOtherPlatforms();
        }
      }
    } catch (e) {
      console.error('Error checking token validity', e);
    }
  }


}

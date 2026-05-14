import { inject, Injectable } from '@angular/core';
import { StorageKeys } from '../utils/Constantes';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Subscription, BehaviorSubject, lastValueFrom, Observable } from 'rxjs';
import { filter, finalize } from 'rxjs/operators';
import { AppConfig } from 'src/app/app.config';
import { MSAL_GUARD_CONFIG, MsalGuardConfiguration, MsalService } from '@azure/msal-angular';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { SignalNotificationService } from 'src/app/modules/auth/signal-notification.service';
import { HttpUrls } from "../utils/ConstantesHttp";
import { AngularDeviceInformationService } from "angular-device-information";
import { LocalStorageService } from "./local-storage.service";
import { FunctionsGeneric } from "../utils/functions.generics";
import { LoadingService } from './loading.service';
import { ApplicationInsightsService } from "./application-insights.service";

@Injectable({
  providedIn: 'root',
})
export class AuthServiceAzureB2c {
  protected deviceInformation = inject(AngularDeviceInformationService);
  protected msalService = inject(MsalService);

  protected msalGuardConfig = inject<MsalGuardConfiguration>(MSAL_GUARD_CONFIG);
  private b2cCodeSubject = new BehaviorSubject<string | null>(LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN) || null);
  public b2cCode$ = this.b2cCodeSubject.asObservable().pipe(filter((v): v is string => !!v));
  public applicationInsightsService = inject(ApplicationInsightsService);

  constructor(private router: Router,
    private http: HttpClient,
    private appConfig: AppConfig,
    private signalRService: SignalNotificationService,
    private loading: LoadingService
  ) {
  }


  storeB2CToken(token: any) {
    LocalStorageService.SetLocalStorage(StorageKeys.B2CTOKEN, token);
    this.b2cCodeSubject.next(token);

    const decodedToken = FunctionsGeneric.getDecodedToken(token);
    try {
      const userId = decodedToken?.sub;
      if (userId) {

          this.signalRService.startConnection(userId, () => {

            const userCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE);
            const sessionId = this.applicationInsightsService.getSessionId();
            this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_AuthServiceAzureB2c_storeB2CToken_${userCode}_${sessionId}` });

            this.router.navigate(['/auth/logout'])
          });
      }
    } catch (e) {
      console.error('No se pudo iniciar la conexión SignalR después de autenticar:', e);
    }

  }

  logout(urlLogout: string): void {
    const idToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);

    const sessionId = this.applicationInsightsService.getSessionId();

      const account = this.msalService.instance.getActiveAccount();
    if (!idToken && !account) {
      this.applicationInsightsService.logTrackTrace({ message: `Error durante el cierre de la sesión no existio idToken o cuenta activa - ${window.performance.now()} - ${sessionId}` });
        this.router.navigate(['/id']);
      return;
    }

    const decodedToken = FunctionsGeneric.getDecodedToken(idToken);
    LocalStorageService.SetLocalStorage(StorageKeys.LOGOUT_STATUS, 'true')
    this.propagateLogout().pipe(finalize(() => {


      try {


        this.msalService.instance.logoutRedirect({

          postLogoutRedirectUri: urlLogout,

          account
          });
      } catch (e) {


        this.applicationInsightsService.logTrackTrace({ message: `Error durante el cierre de la sesión MSAL - ${window.performance.now()} - ${decodedToken.directorCode}_${sessionId}` });
        console.error('Error during MSAL logout redirect:', e);
      }
    })).subscribe({
      error: (err) => {
        this.applicationInsightsService.logTrackTrace({ message: `Error durante SLO por Azure Function - ${window.performance.now()} - ${decodedToken.directorCode}_${sessionId}` });
        console.error('Error al propagar el logout', err);
      }
    });
  }

  public propagateLogout(): Observable<any> {
    const idToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
    const url = this.appConfig.getConfig().api.urlFunction + HttpUrls.GLOBAL_LOGOUT;
    const body = {
      idToken: idToken,
      deviceType: this.deviceInformation.isDesktop() ? 'WEB' : 'MOBILE'
    };
    return this.http.post(url, body, { responseType: 'text' });
  }

  handleCallbackChangePassword() {
    console.log(window.location.hash);
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const state = params.get('state');
    const code = params.get('code');
    const error = params.get('error');
    if (state == StorageKeys.LOGOUT_B2C_URL_STATE) {
      if (error != null) {
        const error_description = params.get('error_description');
        console.log(error_description);
        this.router.navigate(['/perfil']);
      }
      if (code != null) {
        this.router.navigate(['/auth/logout']);
      }
    } else if (error == 'access_denied' || error == 'server_error') {
      window.location.href = window.location.origin + '/#id';
    }
  }

  public checkActivityOtherPlatforms(): Subscription {
    const url = `${this.appConfig.getConfig().api.urlFunction + HttpUrls.GLOBAL_ACTIVITY}`;
    const msalToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
    const decoded: { sub: number } = FunctionsGeneric.getDecodedToken(msalToken);
    const body = {
      idToken: decoded.sub,
      deviceType: `${this.deviceInformation.isDesktop() ? 'WEB' : 'MOBILE'}`,
      senderConnectionId: this.signalRService.connectionId
    };
    return this.http.post(url, body, { responseType: 'text' }).subscribe();
  }

  public async acquireAndPersistMsalToken(): Promise<void> {
    try {
      const account = this.msalService.instance.getActiveAccount() || this.msalService.instance.getAllAccounts()[0];
      if (!account) {
        console.warn('No MSAL active account found to acquire token silently');
        return;
      }
      const scopes = (this.msalGuardConfig.authRequest as any)?.scopes || ['openid', 'profile'];
      const result = await this.msalService.instance.acquireTokenSilent({
        account,
        scopes
      });
      if (result?.idToken) {
        LocalStorageService.SetLocalStorage(StorageKeys.B2CTOKEN, result.idToken);
        this.b2cCodeSubject.next(result.idToken);
      }
    } catch (e) {
      console.error('Silent token acquisition failed; user may need to re-authenticate', e);
    }
  }

  public async initHandleRedirect(): Promise<void> {

    const isLoggedOutLS = LocalStorageService.GetLocalStorage(StorageKeys.LOGOUT_STATUS);
    const loginType = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
    const sessionId = this.applicationInsightsService.getSessionId();
    if (isLoggedOutLS === 'true' && loginType == StorageKeys.LOGIN_TYPE_B2C) {
      this.applicationInsightsService.logTrackTrace({ message: `Forzado de limpieza de variables en initHandleRedirect - ${window.performance.now()}_${sessionId}` });
      localStorage.removeItem(StorageKeys.LOGOUT_STATUS);
      LocalStorageService.RemoveAll();
    }

    try {
      let redirectResult;
      try {
        redirectResult = await lastValueFrom(this.msalService.handleRedirectObservable());
      } catch (error: any) {
        if (error?.errorCode === 'state_mismatch') {
          LocalStorageService.RemoveAll();
          await this.msalService.instance.loginRedirect({ scopes: ['openid', 'profile', 'offline_access'], });
          return;
        }
        throw error;
      }
      if (!redirectResult && this.msalService.instance.getAllAccounts().length === 0) return;
      this.loading.show();
      this.loading.updateTotalPercentage(0);

      if (redirectResult?.account) {
        LocalStorageService.SetLocalStorage(StorageKeys.B2CTOKEN, redirectResult.idToken);
        this.storeB2CToken(redirectResult.idToken);
        this.router.navigate(['id']);
        this.msalService.instance.setActiveAccount(redirectResult.account);
        return;
      }
      this.callSsoSilent();
    } finally {
      this.loading.hide();
    }
  }

  private get isOnIdRoute(): boolean {
    const url = (this.router.url || '').toLowerCase();
    const path = url.split('#')[0].split('?')[0];
    const pathSegments = path.split('/').filter(Boolean);
    const inPath = pathSegments.includes('external')
      || pathSegments.includes('mi-campanha-actual')
      || pathSegments.includes('grupo-personal')
      || (pathSegments[0] === 'auth' && pathSegments[1] === 'logout');

    const hash = (window.location.hash || '').toLowerCase();
    const hashPath = hash.replace(/^#\/?/, '').split('?')[0];
    const hashSegments = hashPath.split('/').filter(Boolean);
    const inHash = hashSegments.includes('external')
      || hashSegments.includes('mi-campanha-actual')
      || (hashSegments[0] === 'auth' && hashSegments[1] === 'logout')
      || hashSegments.includes('grupo-personal');

    return inPath || inHash;
  }

  private async callSsoSilent(): Promise<void> {
    const accounts = this.msalService.instance.getAllAccounts();
    const active = this.msalService.instance.getActiveAccount() || accounts.at(-1);
    if (!this.isOnIdRoute) this.router.navigate(['id']);
    try {
      const sso = await this.msalService.instance.ssoSilent({
        account: active,
        scopes: ['openid', 'profile', 'offline_access']
      });
      if (sso?.account) {
        LocalStorageService.SetLocalStorage(StorageKeys.B2CTOKEN, sso.idToken);
        this.storeB2CToken(sso.idToken);
        this.msalService.instance.setActiveAccount(sso.account);
      }
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        try {
          await this.msalService.instance.loginRedirect({
            scopes: ['openid', 'profile', 'offline_access']
          });
        } catch {
          this.loading.hide();
        }
      }
    }
  }

}
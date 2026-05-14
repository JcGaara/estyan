import { Injectable, inject } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { AppConfig } from 'src/app/app.config';
import { HttpUrls } from "../../shared/utils/ConstantesHttp";
import { AngularDeviceInformationService } from "angular-device-information";
import { Router } from '@angular/router';
import { Subscription } from "rxjs";
import { LocalStorageService } from "../../shared/services/local-storage.service";
import { StorageKeys } from "../../shared/utils/Constantes";
import { FunctionsGeneric } from "../../shared/utils/functions.generics";
import { HttpClient } from "@angular/common/http";
import { MsalService } from '@azure/msal-angular';
import { ApplicationInsightsService } from "../../shared/services/application-insights.service";


@Injectable({
  providedIn: 'root'
})
export class SignalNotificationService {
  public appConfig = inject(AppConfig)
  private deviceInformation = inject(AngularDeviceInformationService);
  private router = inject(Router);
  private msalService = inject(MsalService);
  private connection!: signalR.HubConnection;
  private checkActivityResponseTimer: any;
  private http = inject(HttpClient);
  private responders = new Set<string>();
  public applicationInsightsService = inject(ApplicationInsightsService);


  public get connectionId(): string | null {
    return this.connection?.connectionId || null;
  }

  public async startConnection(userId: string, logoutCallback: () => void): Promise<void> {
    try {
      // 1. Si ya hay conexión activa o conectándose → salir temprano
      if (this.connection &&
        (this.connection.state === signalR.HubConnectionState.Connected ||
          this.connection.state === signalR.HubConnectionState.Connecting)) {
        console.log('Ya existe una conexión SignalR activa o en proceso. Reutilizando...');
        return;
      }

      // 2. Validar si existe una conexión previa
      if (this.connection &&
        (this.connection.state === signalR.HubConnectionState.Disconnected ||
          this.connection.state === signalR.HubConnectionState.Disconnecting)) {
        await this.connection.stop().catch(() => { });
      }

      const deviceType = this.deviceInformation.isDesktop() ? 'WEB' : 'MOBILE';

      // 3. Negociación (solo si no tenemos token válido ya)
      const negotiateRes = await fetch(
        `${this.appConfig.getConfig().api.urlFunction}${HttpUrls.SIGNALR_NEGOTIATE}?userId=${userId}&deviceType=${deviceType}`
      );

      if (!negotiateRes.ok) {
        const msalToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
        const decodedToken = FunctionsGeneric.getDecodedToken(msalToken);
        const sessionId = this.applicationInsightsService.getSessionId();
        this.applicationInsightsService.logTrackTrace({ message: `Servicio de Azure Function SIGNALR_NEGOTIATE no disponible - ${window.performance.now()} - ${decodedToken.directorCode}_${sessionId}` });
        console.error('Error en la negociación de SignalR:', negotiateRes.statusText);
        return;
      }

      const negotiateJson = await negotiateRes.json();
      const { Url: url, AccessToken: accessToken } = negotiateJson;

      // 4. Crear nueva conexión (solo si no existe o estaba en mal estado)
      this.connection = new signalR.HubConnectionBuilder()
        .configureLogging(signalR.LogLevel.None)
        .withUrl(url, { accessTokenFactory: () => accessToken })
        .withAutomaticReconnect({
          nextRetryDelayInMilliseconds: (retryContext) => {
            return [0, 2000, 5000, 10000, 20000][retryContext.previousRetryCount] ?? 30000;
          }
        }).build();

      // Timeout más largo para evitar cortes prematuros
      this.connection.serverTimeoutInMilliseconds = 120000; // 2 minutos
      this.connection.keepAliveIntervalInMilliseconds = 15000; // opcional

      // 5. Handlers (solo se registran una vez)
      this.registerSignalRHandlers(logoutCallback, deviceType);

      // 6. Iniciar conexión
      await this.connection.start();
      console.log('Conexión SignalR iniciada correctamente como', userId, 'ID:', this.connection.connectionId);

      this.searchActivityOtherPlatform();

    } catch (err) {
      console.error('Error al iniciar la conexión SignalR:', err);
      const msalToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
      const decodedToken = FunctionsGeneric.getDecodedToken(msalToken);
      const sessionId = this.applicationInsightsService.getSessionId();
      this.applicationInsightsService.logTrackException({
        exception: err,
        properties: {
          message: `Error al iniciar la conexión SignalR Servicio de Azure Function SIGNALR_NEGOTIATE no disponible - ${window.performance.now()} - ${decodedToken?.directorCode}_${sessionId}`
        }
      });

    }
  }

  private registerSignalRHandlers(logoutCallback: () => void, deviceType: string): void {
    this.connection?.off('ConnectionId');

    this.connection!.on('ForceLogout', (message: any) => {
      if (message.deviceType === 'ALL' || message.deviceType === deviceType) {
        logoutCallback();
        this.connection?.off('ForceLogout');
      }
    });

    this.connection!.on('ConnectionId', (connectionId: string) => {
      console.log('Connection ID recibido:', connectionId);
    });

    // Opcional: detectar cierre inesperado
    this.connection!.onclose((error) => {
      console.warn('Conexión SignalR cerrada', error);
    });

    this.connection!.onreconnecting((error) => {
      console.warn('Reconectando SignalR...', error);
      if (error === undefined) this.router.navigate(['/']);
    });

    this.connection!.onreconnected((connectionId) => {
      console.log('Reconectado correctamente. Nuevo ID:', connectionId);
      this.searchActivityOtherPlatform(); // volver a notificar actividad
    });
  }

  public get statusConnection(): boolean {
    return this.connection && this.connection.state === signalR.HubConnectionState.Connected;
  }

  public async stopConnection(): Promise<any> {
    if (this.connection && this.connection.state !== signalR.HubConnectionState.Disconnected) {
      try {
        await this.connection.stop();
      } catch (err) {
        console.error('Error al detener conexión para User', err);
      }
    }
  }

  private searchActivityOtherPlatform() {
    try {
      const deviceType = this.deviceInformation.isDesktop() ? 'WEB' : 'MOBILE';
      this.connection.on('CheckActivityCall', (message: any) => {
        if (message.deviceType !== deviceType) return;
        if (message.senderConnectionId === this.connection.connectionId) {
          this.timerControllerResponseActivity();
          return;
        }
        this.responseActivityOtherPlatforms();
      });
    } catch (err: any) {
      console.error('Error starting connection:', err);
    }
  }

  public responseActivityOtherPlatforms(): Subscription {
    const url = `${this.appConfig.getConfig().api.urlFunction + HttpUrls.GLOBAL_ACTIVITY}`;
    const msalToken = LocalStorageService.GetLocalStorage(StorageKeys.B2CTOKEN);
    const decoded: { sub: number } = FunctionsGeneric.getDecodedToken(msalToken);
    const body = {
      idToken: decoded.sub,
      deviceType: `${this.deviceInformation.isDesktop() ? 'WEB' : 'MOBILE'}`,
      senderConnectionId: this.connectionId,
      isActive: true
    };
    return this.http.post(url, body, { responseType: 'text' }).subscribe();
  }

  private timerControllerResponseActivity() {
    try {
      if (this.checkActivityResponseTimer) {
        clearTimeout(this.checkActivityResponseTimer);
        this.checkActivityResponseTimer = null;
      }
      this.responders.clear();

      const onResponse = async (payload?: { source?: string }) => {
        const source = payload?.source ?? `unknown-${Date.now()}`;
        this.responders.add(source);

        if (this.responders.size >= 2) { //orígenes → cerrar sesión
          if (this.checkActivityResponseTimer) {
            clearTimeout(this.checkActivityResponseTimer);
            this.checkActivityResponseTimer = null;
          }
          this.connection.off('ResponseActivityCall', onResponse);


          try {
            const userCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE);
            const sessionId = this.applicationInsightsService.getSessionId();
            this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_SignalNotificationService_timerControllerResponseActivity_Response_1_${userCode}_${sessionId}` });
          } catch (err) {
            console.error(err);
          }



          this.router.navigate(['/auth/logout']);
          return;
        }

        // Primera respuesta → renovar token y limpiar temporizador
        if (this.checkActivityResponseTimer) {
          clearTimeout(this.checkActivityResponseTimer);
          this.checkActivityResponseTimer = null;
        }
        await this.acquireAndPersistIdTokenSilent();
      };

      this.connection.off('ResponseActivityCall', onResponse);
      this.connection.on('ResponseActivityCall', onResponse);
      this.checkActivityResponseTimer = setTimeout(() => {
        this.connection.off('ResponseActivityCall', onResponse);
        this.checkActivityResponseTimer = null;


        try {
          const userCode = LocalStorageService.GetLocalStorage(StorageKeys.USER_CODE);
          const sessionId = this.applicationInsightsService.getSessionId();
          this.applicationInsightsService.logTrackTrace({ message: `MAYA_Logout_Motivo_SignalNotificationService_timerControllerResponseActivity_Response_2_${userCode}_${sessionId}` });
        } catch (err) {
          console.error(err);
        }



        this.router.navigate(['/auth/logout']);
      }, 3000); //Wait 3 seconds for response
    } catch (e) {
      console.error('Error configurando el temporizador de respuesta:', e);
    }
  }

  private async acquireAndPersistIdTokenSilent(): Promise<void> {
    try {
      const account = this.msalService.instance.getActiveAccount() || this.msalService.instance.getAllAccounts()[0];
      if (!account) {
        console.warn('SignalNotificationService: No active MSAL account to acquire token silently');
        return;
      }
      const result = await this.msalService.instance.acquireTokenSilent({
        account,
        scopes: ['openid', 'profile']
      });
      if (result?.idToken) {
        LocalStorageService.SetLocalStorage(StorageKeys.B2CTOKEN, result.idToken);
      }
    } catch (e) {
      console.error('SignalNotificationService: Silent token acquisition failed', e);
    }
  }

}

import { Injectable } from '@angular/core';
import { ApplicationInsights } from '@microsoft/applicationinsights-web';
import { environments } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApplicationInsightsService {
  public appInsights: ApplicationInsights;

  constructor() {
    this.appInsights = new ApplicationInsights({
      config: {
        instrumentationKey: environments.applicationInsightsKey,
        enableAutoRouteTracking: true,
      }
    });

    this.appInsights.loadAppInsights();

  }

  // Registrar eventos personalizados
  logEvent(object: any) {
    this.appInsights.trackEvent(object);
  }

  logTrackTrace(object: any) {
    this.appInsights.trackTrace(object);
  }


  logTrackException(object: any) {
    this.appInsights.trackException(object);
  }

  // Registrar errores y excepciones
  logException(error: Error, severityLevel = 3) {
    this.appInsights.trackException({ exception: error, severityLevel });
  }

  // Registrar vistas de página
  logPageView(name?: string, uri?: string) {
    this.appInsights.trackPageView({ name, uri });
  }

  // Asegurar que el tracking de rutas funcione bien en Angular
  getSessionId(): string | undefined {

    return this.appInsights.context?.getSessionId()
  }


}
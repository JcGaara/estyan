import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { AppConfig } from 'src/app/app.config';
import { LoadingService } from '../services/loading.service';
import { HttpClientSettings } from '../utils/ConstantesHttp';

@Injectable()
export class HttpLoadingInterceptor implements HttpInterceptor {
  private currentUrl: string = "";
  private routerSubscription: Subscription;

  constructor(
    private _loading: LoadingService,
    public appConfig: AppConfig,
    private router: Router
  ) {
    this.currentUrl = this.router.url;
    this.routerSubscription = this.router.events.subscribe(() => {
      if (this.currentUrl !== this.router.url) {
        this.currentUrl = this.router.url;
        this.resetInterceptorState();
      }
    });
  }

  ngOnDestroy() {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<any>> {


    console.log("current url ", this.currentUrl)

    if (this.currentUrl == "/login" || this.currentUrl == "/switch-account" || this.currentUrl == "/login-staff" || this.currentUrl == "/id") {
      return next.handle(request);
    }

    if (HttpClientSettings.shouldShowProgressForUrl(request.url)) {
      this._loading.setLoading(true, request.url);
      this._loading.totalRequests++;

      console.log('totalRequests:>' + this._loading.totalRequests)
      this._loading.updateTotalPercentage(this.calculateTotalProgress());

      return next.handle(request).pipe(
        finalize(() => {
          if (HttpClientSettings.shouldShowProgressForUrl(request.url)) {
            this._loading.completedRequests++;

            console.log('completed Requests:>' + this._loading.completedRequests)
            // Actualizar el progreso total después de que se completa la solicitud
            this._loading.updateTotalPercentage(this.calculateTotalProgress());

            this._loading.setLoading(false, request.url);
          }
        })
      );
    } else {
      return next.handle(request);
    }
  }

  private calculateTotalProgress(): number {
    if (this._loading.totalRequests == 0) {
      return 0; // No se ha iniciado ninguna solicitud
    }

    return Math.round((this._loading.completedRequests / this._loading.totalRequests) * 100);
  }

  private resetInterceptorState(): void {
    console.log(this.currentUrl)
    console.log('Resetting interceptor state');
    this._loading.totalRequests = 0;
    this._loading.completedRequests = 0;
    this._loading.updateTotalPercentage(0);
    this._loading.resetState();

  }
}
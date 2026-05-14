import { Injectable, Injector } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { RespuestaBase } from '../models/base/RespuestaBase';
import { ToastService } from 'src/app/modules/layout/components/toast/toast.service';
import { TranslateService } from '@ngx-translate/core';

@Injectable()
export class HttpResponseInterceptor implements HttpInterceptor {

  private pageOmitToast = [
    'login',
    'login-staff',
    'id'
  ];

  constructor(
    private toastService: ToastService,
    private readonly injector: Injector,
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((response: any) => {
        if (response instanceof HttpErrorResponse) {
          const translateService = this.injector.get(TranslateService);
          let respuestaBase = response.error as RespuestaBase<any>;
          respuestaBase.Errors?.forEach(error => {
            if (!this.ValidateExcludeToast(request.url)) {
              translateService.get(`errors.${error.code}`).subscribe((response) => {
                this.toastService.show(response, { classname: 'toast-item-error', delay: 5000 });
              });
            }
          });
        }

        return throwError(response);
      }));
  }

  private ValidateExcludeToast(url: string): boolean {
    return !!this.pageOmitToast.find((x) => url.includes(x));
  }
}

import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from 'src/app/modules/auth/auth.service';

@Injectable()
export class HttpResponse401Interceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private authService: AuthService,
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      tap((event: HttpEvent<any>) => {
        if (event instanceof HttpResponse && event.status === 200) {
          const responseBody = event.body;
          if (responseBody && responseBody.code === '013') {
            console.log('El código de respuesta es 013');
            this.authService.isRestrictedBySanction = true;
          }else{
            this.authService.isRestrictedBySanction = false;
          }
        }
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          const currentRoute = this.router.url;

          // Excluir las rutas donde no queremos hacer redirección
          const excludedRoutes = ['/login', '/login-staff', '/switch-account', '/geolocation', '/selector-paises', '/error', '/id'];

          if (!excludedRoutes.includes(currentRoute)) {
            console.log('401 - Redireccionando');

            this.authService.logout();
            let url = this.authService.getUrlLogout
            window.location.href =  url ==''? "/": "/#/"+url ;
          }
        }

        // En cualquier otro error, continúa lanzando el error
        return throwError(error);
      })
    );
  }

}

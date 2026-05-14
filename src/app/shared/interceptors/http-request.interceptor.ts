// import { SessionService } from 'src/app/shared/services/session.service';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import dayjs from 'dayjs';
import { EMPTY, Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { AuthService } from 'src/app/modules/auth/auth.service';
// import { RespuestaBase } from '../models/base/RespuestaBase';
// import { ConfirmacionModalInput } from '../components/confirmacion-modal/confirmacion-modal-input';
// import { Labels } from '../utils/Constantes';
// import { ConfirmacionModalTipo } from '../components/confirmacion-modal/confirmacion-modal-tipo';
// import { ConfirmacionModalService } from '../components/confirmacion-modal/confirmacion-moda.service';
// import { environment } from 'src/environments/environment';
// import { NgxSpinnerService } from 'ngx-spinner';
import { ProfileService } from 'src/app/modules/layout/profile.service';
@Injectable()
export class HttpRequestInterceptor implements HttpInterceptor {
  private requests: number = 0;
  private headersExceptions = [
    '/login',
    '/login-b2c',
    '/switch-account',
    'https://api.ipify.org',
    // `https://${environment.okta_auth.domain}`,
    // 'api/seguridad/obtener-autenticado',
  ];
  private spinnerExceptions = [
    // 'api/v1/users',
    // 'archivo/visualizar',
    // 'api/usuario/UsuariosOkta',
    // 'api/comun/usuario/listar',
    // 'api/comun/usuario/obtener',
    // 'api/proceso-individual/iniciar',
    // 'api/proceso-individual/',
    // 'api/seguridad/obtener-autenticado',
    // 'api/aplicacion/obtener-imagen',
    // 'api/usuario/obtener-datos-usuario-seguridad',
    // 'api/carta-utilidad/enviar'
  ];

  constructor(
    private authService: AuthService,
    private profileService: ProfileService,
    private router: Router,
    // private spinner: NgxSpinnerService,
    // private confirmacionModalService: ConfirmacionModalService,
  ) { }

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    // if (!this.ValidarExcluirSpinner(request.url)) {
    //   this.requests++;
    // }
    if (this.requests > 0) {
    //   this.spinner.show();
    }
    if (!this.ValidaExcluirToken(request.url)) {
      request = request.clone(this.ConstruirCabecerasApi(request));
    }
    return next.handle(request).pipe(
      finalize(() => {
        if (!this.ValidarExcluirSpinner(request.url)) {
          this.requests--;
          if (this.requests === 0) {
            // this.spinner.hide();
          }
        }
      })
    );
  }

   private ConstruirCabecerasApi(request: HttpRequest<unknown>): any {

    if (this.validarExpiracionToken()) {
      return EMPTY; // Cancela la petición actual si el token ha expirado
    }  
   
    const tokenMaya = this.authService.getToken();    
    let headers = request.headers;
    const transactionId = this.authService.getTransactionId();

    headers = headers.append('Authorization', 'Bearer ' + tokenMaya);
    headers = headers.append('origin-login',  "maya");
    headers = headers.append('country-code', this.authService.getCountryCode().toUpperCase());
    headers = headers.append('client-version', '1.0');
    headers = headers.append('client-ip', this.authService.getIp());
    if(!!transactionId)
      headers = headers.append('transaction-id', transactionId);

    if(this.profileService.userDataStorage){
      let rank = this.profileService.userDataStorage.rank;
      if (rank > 0) {
        headers = headers.append('main-start', '' + rank);   
      }
    }

    return { headers };
  }

  private ValidarExcluirSpinner(url: string): boolean {
    return !!this.spinnerExceptions.find((x) => {
      return url.includes(x) ||
        (url.includes('archivo/') && url.includes('view'))
    });
  }

  private ValidaExcluirToken(url: string): boolean {
    return !!this.headersExceptions.find((x) => url.includes(x));
  }

  private validarExpiracionToken(): boolean {
    const timeExpire = this.authService.getTokenExpire();  
    if (timeExpire) {
      const isExpired = dayjs(timeExpire).utc().isBefore(dayjs().utc());
      if (isExpired) {
        this.router.navigate(['/auth/logout']);
        return true; // Token expirado
      }
    }
    return false; // Token válido
  }

}

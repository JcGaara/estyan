import { AuthService } from './../../auth.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { AuthServiceAzureAd } from 'src/app/shared/services/auth-service-azure-ad';
import { ParametersService } from 'src/app/shared/services/parameters.service';
import { CommonUtils } from 'src/app/shared/utils/common-utils';
import { AuthServiceAzureB2c } from 'src/app/shared/services/auth-service-azure-b2c';

@Component({
    selector: 'app-logout',
    templateUrl: './logout.component.html',
    styleUrls: ['./logout.component.scss'],
    standalone: false
})
export class LogoutComponent implements OnInit, OnDestroy {

  private logoutChannel?: BroadcastChannel;

  constructor(
    public authService: AuthService,
    private router: Router,
    public authServiceAzureAD: AuthServiceAzureAd,
    public authServiceAzureB2c: AuthServiceAzureB2c,
    public parametersService: ParametersService,
  ) {
  }

  ngOnInit() {
    let url = this.authService.getUrlLogout;
    const LOGIN_TYPE = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
    console.log(LOGIN_TYPE);
    this.authService.logout();

    if (LOGIN_TYPE == StorageKeys.LOGIN_TYPE_GGP) {
      if (url) {
        this.router.navigate(['/' + url]);
      } else {
        this.router.navigate(['/login']);
      }
      LocalStorageService.RemoveAll();
      this.logoutChannel = new BroadcastChannel('app-logout');
      this.logoutChannel?.postMessage({ type: 'logout' });
    }else if(LOGIN_TYPE==StorageKeys.LOGIN_TYPE_STAFF_ENTRA_ID)
    {
      LocalStorageService.RemoveAll();
      this.logoutChannel = new BroadcastChannel('app-logout');
      this.logoutChannel?.postMessage({ type: 'logout' });
      this.authServiceAzureAD.logout(window.location.origin+"/#/login-staff");
    }else if(LOGIN_TYPE==StorageKeys.LOGIN_TYPE_B2C)
    {
      this.closeSessionMisReportes();
      this.authServiceAzureB2c.logout(window.location.origin+"/#/id");
    }else{
      this.router.navigate(['/geolocation']);
    }
  }

  private getUrlCloseSessionCommerce() {
    if (this.parametersService.parameters==null || this.parametersService.parameters.length==0) {
      this.parametersService.getParametersFromLocalStorage();
    } 
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES
      && x.key == 'B2B_LOGOUT')?.valueString
  }

  closeSessionCommerce() {
    console.log('closeSessionCommerce inicio');
    let urlResponse = this.getUrlCloseSessionCommerce();

    if (urlResponse) {
      console.log('closeSessionCommerce:'+urlResponse);
      CommonUtils.handleClickRedirect(document.createElement('a'), urlResponse);
    }
    console.log('closeSessionCommerce fin');
  }

  private getUrlCloseSessionMisReportes() {
    if (this.parametersService.parameters==null || this.parametersService.parameters.length==0) {
      this.parametersService.getParametersFromLocalStorage();
    } 
    return this.parametersService.parameters?.find((x: any) => x.group == StorageKeys.PARAMETER_CONF_INTEGRACIONES
      && x.key == 'B2B_LOGOUT_MISREPORTES')?.valueString
  }

  closeSessionMisReportes() {
    console.log('closeSessionMisReportes inicio');
    let urlResponse = this.getUrlCloseSessionMisReportes();
    if (urlResponse) {
      console.log('closeSessionMisReportes:'+urlResponse);
      CommonUtils.handleClickRedirect(document.createElement('a'), urlResponse);
    }
    console.log('closeSessionMisReportesfin');
  }

  ngOnDestroy(): void {
    // Cerrar BroadcastChannel
    try { this.logoutChannel?.close(); } catch { }
  }
}

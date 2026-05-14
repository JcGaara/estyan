import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { LocalStorageService } from 'src/app/shared/services/local-storage.service';
import { StorageKeys } from 'src/app/shared/utils/Constantes';
import { AuthService } from './auth.service';
import { AuthServiceAzureB2c } from 'src/app/shared/services/auth-service-azure-b2c';

@Injectable({providedIn: 'root'})
class AuthGuard {
  constructor(public auth: AuthService, public router: Router, public authServiceAzureB2c: AuthServiceAzureB2c) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    if (state.url.startsWith("/id")) {
      const redirectUrl = state.url.substring(3);
      if (!this.auth.isAuthenticated(state.url)) {
        this.logoutB2CGuard(redirectUrl);
        return true;
      }
      else{
          if (this.hasFragment(redirectUrl)) {
            const [urlWithoutFragment, fragment] = redirectUrl.split('#');
            this.router.navigate([urlWithoutFragment], {
              fragment: fragment
            });
          }
          else {
            this.router.navigate([redirectUrl]);
          }
      }
    }

    if(!this.auth.isAuthenticated(state.url)){
      this.auth.redirectUrl = state.url; // Guarda la URL actual

      this.logoutGuard();

      return false
    }
    return true;
  }

  logoutGuard() {
    const LOGIN_TYPE = LocalStorageService.GetLocalStorage(StorageKeys.LOGIN_TYPE);
    console.log(LOGIN_TYPE);

    //Limpiamos LocalStorage y SessionStorage resagado
    this.auth.logout();

    if(LOGIN_TYPE==StorageKeys.LOGIN_TYPE_B2C){
      this.authServiceAzureB2c.logout(window.location.origin+"/#/id");
    }else{
      this.router.navigate(['/geolocation']);
    }
  }
  logoutB2CGuard(url: string) {
    //Limpiamos LocalStorage y SessionStorage resagado
    this.auth.logout();
    LocalStorageService.SetLocalStorage(StorageKeys.REDIRECT_URL, url);
    this.auth.redirectUrl = url; // Guarda la URL actual
    this.router.navigate(['/id']);
  }

  hasFragment(url: any): boolean {
    return url.includes('#');
  }
}

export const AuthGuardService: CanActivateFn = (next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean => {
  return inject(AuthGuard).canActivate(next, state);
}

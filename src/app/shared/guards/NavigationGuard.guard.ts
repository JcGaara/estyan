import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { ShowModalChangeRoute } from '../services/show-modal';
import { DeniedNavigationUserService } from '../services/denied-navigation-user';

@Injectable({
  providedIn: 'root', // Esto asegura que el guard esté disponible en toda la app
})
export class NavigationGuard {
  private formValid: boolean = false;
  private isDataChanged: boolean = false;
  private readonly IS_URL_OPEN_MODAL: readonly string[] = [
    '/perfil/editar-direccion',
    '/perfil/editar',
    '/perfil/editar-celular',
    '/perfil/editar-recomendante'
  ];

  constructor(
    private router: Router,
    private showModalChangeRoute: ShowModalChangeRoute,
    private deniedNavigationUserService: DeniedNavigationUserService
  ) {
    this.formValid=false;
    this.isDataChanged=false;
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | Observable<boolean> | Promise<boolean> {
    if (this.deniedNavigationUserService.isInitialized()) {
      if (!this.deniedNavigationUserService.skipValidatePath(state.url) && 
          !this.deniedNavigationUserService.isAllowedNavigation(state.url)) {
        this.router.navigate(['/error/denied']);
        return false;
      }
    }

    if (this.formValid && this.isDataChanged) {
      this.showModalChangeRoute.updateSharedVariable("NAVIGATION_ADDRESS", true);
      return false;
    }

    return true; // Permite la navegación
  }

  setFormValid(valid: boolean): void {
    if (this.IS_URL_OPEN_MODAL.includes(this.router.url)) {
      this.formValid = valid;
    } else {
      this.formValid = false;
    }
  }

  setIsDataChanged(changed: boolean): void {
    if (this.IS_URL_OPEN_MODAL.includes(this.router.url)) {
      this.isDataChanged = changed;
    } else {
      this.isDataChanged = false;
    }
  }
}

export const NavigationGuardService: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | Observable<boolean> | Promise<boolean> => {
  return inject(NavigationGuard).canActivate(route, state);
};
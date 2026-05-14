import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { ProfileService } from 'src/app/modules/layout/profile.service';

@Injectable({
  providedIn: 'root',
})
export class EmployeeGuard  { 

    constructor(private router: Router,
        public profileService: ProfileService) { 
            profileService.getDataProfileFromLocalStorageOrBackend();
        }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | Observable<boolean> | Promise<boolean> {
       
        if(this.profileService.userData.isEmployee)
        {
            this.router.navigate(['/error/denied']);
            return false;
        }

        return true; // Permite la navegación
    }

}
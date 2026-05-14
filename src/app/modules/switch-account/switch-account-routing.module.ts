import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SwitchAccountComponent } from './pages/switch-account/switch-account.component';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth/auth.service';

const routes: Routes = [
  {
    path:'',
    canActivate:[NavigationGuardService],
    component:SwitchAccountComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SwitchAccountRoutingModule {  
    constructor(
      public translate: TranslateService,
      public authService: AuthService,
    ) {
      //if (this.authService.getCountryCode()) {
        // translate.setDefaultLang(this.authService.getCountryCode());
        // translate.use(this.authService.getCountryCode());
      //}else{
        // translate.setDefaultLang('ec');
        // translate.use('ec');     
      //}
    }
 }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationGuard } from 'src/app/shared/guards/NavigationGuard.guard';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { LoginComponent } from './login/pages/login/login.component';
import { LogoutComponent } from './pages/logout/logout.component';
import { ClearSessionComponent } from './pages/clear-session/clear-session.component';


const routes: Routes = [
  {
    path:'',  
    canActivate: [NavigationGuardService],
    component:LoginComponent
  },
  {    

    path:'logout',  
    canActivate: [NavigationGuardService],
    component:LogoutComponent
  },
  {
    path: 'clear-session',
    canActivate: [NavigationGuard],
    component: ClearSessionComponent
  }
  // {
  //   path:'id',
  //   component:LoginAzureB2CComponent,
  //   data: { countryCode: 'mx' }
  // },
  // {
  //   path:'id/auth-error',
  //   component:AuthErrorComponent,
  //   data: { countryCode: 'mx' }
  // },
  // {
  //   path:'id/auth-error/:code',
  //   component:AuthErrorComponent,
  //   data: { countryCode: 'mx' }
  // }

]

@NgModule({

  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule]
})
export class AuthRoutingModule { }

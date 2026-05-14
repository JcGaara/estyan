import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { AuthErrorComponent } from '../pages/auth-error/auth-error.component';
import { AuthB2CErrorComponent } from '../pages/auth-b2-c-error/auth-b2-c-error.component';
import { AuthB2CErrorTecComponent } from '../pages/auth-b2-c-error-tec/auth-b2-c-error-tec.component';
import { AuthGuardService as AuthGuard } from '../auth-guard.service';
import { LoginAzureB2cIdComponent } from './pages/login-azure-b2c-id/login-azure-b2c-id.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [NavigationGuardService],
    component: LoginAzureB2cIdComponent
  },
  {
    path: 'auth-error',
    component: AuthErrorComponent,
    canActivate: [NavigationGuardService],
    // data: { countryCode: 'mx' }
  },
  {
    path: 'auth-error/:code',
    component: AuthErrorComponent,
    canActivate: [NavigationGuardService],
    // data: { countryCode: 'mx' }
  },
  {
    path: 'errorPage/:codeError/pe_tec',
    component: AuthB2CErrorTecComponent
  },
  {
    path: 'errorPage/:codeError/:codeCountry',
    component: AuthB2CErrorComponent
  },
  {
    path: 'mi-campanha-actual',
    canActivate: [ AuthGuard, NavigationGuardService], 
    loadChildren: () => import('../../../modules/seguimiento/seguimiento.module').then(m => m.SeguimientoModule)
  },
  {
    path: 'grupo-personal',
    canActivate: [ AuthGuard, NavigationGuardService], 
    loadChildren: () => import('../../../modules/grupo-personal/grupo-personal.module').then(m => m.GrupoPersonalModule)
  },
  {
    path: 'perfil',
    canActivate: [ AuthGuard, NavigationGuardService], 
    loadChildren: () => import('../../../modules/perfil/perfil.module').then(m => m.PerfilModule)
  },
  {
    path: 'inicio',
    canActivate: [ AuthGuard, NavigationGuardService], 
    loadChildren: () => import('../../../modules/home/home.module').then(m => m.HomeModule)
  },
  {
    path: ':country',
    component: LoginAzureB2cIdComponent,
    canActivate: [NavigationGuardService],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginB2cRoutingModule { }

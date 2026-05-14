import { NgModule } from '@angular/core';
import { ExtraOptions, RouterModule, Routes } from '@angular/router';
import { AuthGuardService as AuthGuard } from './modules/auth/auth-guard.service';
import { AuthB2CErrorTecComponent } from './modules/auth/pages/auth-b2-c-error-tec/auth-b2-c-error-tec.component';
import { NavigationGuardService } from './shared/guards/NavigationGuard.guard';
import { MsalGuard } from "@azure/msal-angular";
import { AuthB2CErrorComponent } from './modules/auth/pages/auth-b2-c-error/auth-b2-c-error.component';
import { RedirectComponent } from './modules/redirect/redirect.component';

const routes: Routes = [
  {
    path: 'login',
    canActivate: [NavigationGuardService],
    loadChildren: () => import('./modules/auth/login/login.module').then((m) => m.LoginModule)
  },
  {
    path: 'auth',
    canActivate: [NavigationGuardService],
    loadChildren: () => import('./modules/auth/auth.module').then((m) => m.AuthModule)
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
    path: 'id',
    canActivate: [NavigationGuardService, MsalGuard],
    loadChildren: () => import('./modules/auth/login-b2c/login-b2c.module').then((m) => m.LoginB2cModule)
  },

  {
    path: 'errorPage/:codeError/pe_tec',
    component: AuthB2CErrorTecComponent
  },

  /*
  {
    path: 'login/mx',
    loadChildren: () => import('./modules/auth/auth.module').then((m) => m.AuthModule),
    data: { countryCode: 'mx' }
  },*/
  // {
  //   path: 'login/gt',
  //   loadChildren: () => import('./modules/auth/auth.module').then((m) => m.AuthModule),
  //   data: { countryCode: 'gt' }
  // },

  {
    path: 'redirect',
    canActivate: [NavigationGuardService],
    component: RedirectComponent
  },
  {
    path: 'login-staff',
    loadChildren: () => import('./modules/auth/login/login.module').then((m) => m.LoginModule),
    data: { userType: 'staff' },
    canActivate: [NavigationGuardService],
  },
  {
    path: 'geolocation',
    canActivate: [NavigationGuardService],
    loadChildren: () => import('./modules/geolocation/geolocation.module').then((m) => m.GeolocationModule)
  },
  {
    path: 'selector-paises',
    canActivate: [NavigationGuardService],
    loadChildren: () => import('./modules/selector-paises/selector-paises.module').then((m) => m.SelectorPaisesModule)
  },
  {
    path: 'switch-account',
    loadChildren: () => import('./modules/switch-account/switch-account.module').then((m) => m.SwitchAccountModule),
    canActivate: [AuthGuard, NavigationGuardService]
  },
  {
    path: 'error',
    canActivate: [NavigationGuardService],
    loadChildren: () => import('./modules/error/error.module').then((m) => m.ErrorModule)
  },
  {
    path: '',
    loadChildren: () => import('./modules/layout/layout.module').then((m) => m.LayoutModule),
    canActivate: [AuthGuard, NavigationGuardService]
  },
  {
    path: 'external',
    loadChildren: () => import('./modules/external-sites/external-sites.module').then(m => m.ExternalSitesModule),
    canActivate: [AuthGuard, NavigationGuardService]
  },
  { path: 'preguntas-frecuentes', canActivate: [NavigationGuardService], loadChildren: () => import('./modules/preguntas-frecuentes/preguntas-frecuentes.module').then(m => m.PreguntasFrecuentesModule) },
  { path: 'legales', loadChildren: () => import('./modules/legales/legales.module').then(m => m.LegalesModule) },
  { path: 'yanbal-responde', canActivate: [NavigationGuardService], loadChildren: () => import('./modules/yanbal-responde/yanbal-responde.module').then(m => m.YanbalRespondeModule) },
  { path: '**', redirectTo: '/inicio' },

];

const routerOptions: ExtraOptions = {
  useHash: true,
  scrollPositionRestoration: 'enabled',
  anchorScrolling: 'enabled',
};

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

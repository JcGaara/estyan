import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { AuthGuardService as AuthGuard } from '../auth/auth-guard.service';
import { LayoutComponent } from './components/layout/layout.component';
import { EmployeeGuard } from 'src/app/shared/guards/EmployeeGuard.guard';
//import { MayaLayoutComponent } from './components/maya-layout/maya-layout.component';
const routes: Routes = [
/*
  {
    path: '',
    component: MayaLayoutComponent,
    canActivate: [NavigationGuardService],
    children: [
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
      {
        path: 'inicio',
        loadChildren: () =>
          import('../home/home.module').then((m) => m.HomeModule),
        canActivate: [AuthGuard, NavigationGuardService],
      },
    ],
  },*/

  {
    path: '',
    component: LayoutComponent,
    canActivate: [NavigationGuardService],
    children: [

      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
      {
        path: 'inicio',
        loadChildren: () =>
          import('../home/home.module').then((m) => m.HomeModule),
        canActivate: [AuthGuard, NavigationGuardService],
      },
      {
        path: 'mi-campanha-actual',
        loadChildren: () => import('../seguimiento/seguimiento.module').then((m) => m.SeguimientoModule),
        canActivate: [AuthGuard, NavigationGuardService,EmployeeGuard]
      },
      {
        path: 'grupo-personal',
        loadChildren: () => import('../grupo-personal/grupo-personal.module').then((m) => m.GrupoPersonalModule),
        canActivate: [AuthGuard, NavigationGuardService,EmployeeGuard]
      },
      {
        path: 'perfil',
        loadChildren: () => import('../perfil/perfil.module').then((m) => m.PerfilModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'consultoras',
        loadChildren: () => import('../consultoras/consultoras.module').then(m => m.ConsultorasModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'contactanos',
        loadChildren: () => import('../contacto/contacto.module').then(m => m.ContactoModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'preguntas-frecuentes',
        loadChildren: () => import('../preguntas-frecuentes/preguntas-frecuentes.module').then(m => m.PreguntasFrecuentesModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'yanbal-responde',
        loadChildren: () => import('../yanbal-responde/yanbal-responde.module').then(m => m.YanbalRespondeModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'mis-pedidos',
        loadChildren: () => import('../mis-pedidos/mis-pedidos.module').then(m => m.MisPedidosModule),
        canActivate: [AuthGuard, NavigationGuardService]
      },
      {
        path: 'legales',
        loadChildren: () => import('../legales/legales.module').then(m => m.LegalesModule),
        canActivate: [AuthGuard, NavigationGuardService]
      }


    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule { }


import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { ReporteDePedidosComponent } from './pages/reporte-de-pedidos/reporte-de-pedidos.component';
import { AuthGuardService as AuthGuard } from '../auth/auth-guard.service';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth/auth.service';

const routes: Routes = [

{
  path:'reporte-de-pedidos',
  component:ReporteDePedidosComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
}

]

@NgModule({

  imports: [
    RouterModule.forChild(routes)
  ],
  exports:[RouterModule]
})
export class MisPedidosRoutingModule {

  
    constructor(
      public translate: TranslateService,
      public authService: AuthService,
    ) {
    }
    
 }
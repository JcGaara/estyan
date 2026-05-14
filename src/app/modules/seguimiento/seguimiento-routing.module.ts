

import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { SeguimientoComponent } from './pages/seguimiento/seguimiento.component';
import { IncorporaYGanaComponent } from './pages/incorpora-y-gana/incorpora-y-gana.component';
import { IncorporaYGanaBoletinComponent } from './pages/incorpora-y-gana-boletin/incorpora-y-gana-boletin.component';
import { IncorporaYGanaBoletinMediosPagoComponent } from './pages/incorpora-y-gana-boletin-medios-pago/incorpora-y-gana-boletin-medios-pago.component';
import { AuthGuardService as AuthGuard } from '../auth/auth-guard.service';
import { NavigationGuardService } from 'src/app/shared/guards/NavigationGuard.guard';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth/auth.service';
import { ConsultoraDetalleComponent } from '@components/consultora-detalle/consultora-detalle.component';
import { ListadoDeudasComponent } from '../consultoras/pages/listado-deudas/listado-deudas.component';

const routes: Routes = [
{
  path: '',
  component: SeguimientoComponent,
  data: { animationState: 'One' },
  canActivate: [AuthGuard,NavigationGuardService],
  children:[
    {path:'',
      component:ConsultoraDetalleComponent,
      data: { animationState: 'Two' },
      canActivate: [AuthGuard,NavigationGuardService]
    },
    {path:'listado-deuda',
      component: ListadoDeudasComponent,
      data: { animationState: 'Two' },
      canActivate: [AuthGuard,NavigationGuardService]
    },
  ]
},
{
  path:'incorpora-y-gana',
  component:IncorporaYGanaComponent,
  data: { animationState: 'Two' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'incorpora-y-gana/boletin',
  component:IncorporaYGanaBoletinComponent,
  data: { animationState: 'Three' },
  canActivate: [AuthGuard,NavigationGuardService]
},
{
  path:'incorpora-y-gana/boletin/medios-pago',
  component:IncorporaYGanaBoletinMediosPagoComponent,
  data: { animationState: 'Four' },
  canActivate: [AuthGuard,NavigationGuardService]
}
]

@NgModule({

  imports: [
    RouterModule.forChild(routes)
  ],
  exports:[RouterModule]
})
export class SeguimientoRoutingModule { 

  constructor(
    public translate: TranslateService,
    public authService: AuthService,
  ) {
  }
}